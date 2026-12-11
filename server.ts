import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import multer from 'multer';
import { extractText } from 'unpdf';
import { createServer as createViteServer } from 'vite';
import {
  attachOptionalUser,
  hashPassword,
  requireAuth,
  signAuthToken,
  verifyPassword,
  type AuthenticatedRequest,
} from './server/auth.ts';
import {
  createUser,
  deleteAnalysisForGuest,
  deleteAnalysisForUser,
  findUserByEmail,
  getAnalysisById,
  insertAnalysis,
  listAnalysesForGuest,
  listAnalysesForUser,
} from './server/db.ts';
import { runResumeAnalysis } from './server/analyzer.ts';
import type { AnalysisHistoryItem, AnalysisResult } from './src/types.ts';

const PORT = 3000;
const MAX_PDF_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_PDF_SIZE_BYTES,
  },
  fileFilter: (_req, file, cb) => {
    const isPdfMime = file.mimetype === 'application/pdf' || file.mimetype === 'application/x-pdf';
    const isPdfExt = file.originalname.toLowerCase().endsWith('.pdf');
    if (!isPdfMime && !isPdfExt) {
      cb(new Error('Only PDF (.pdf) resume files are supported.'));
      return;
    }
    cb(null, true);
  },
});

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getGuestClientId(req: express.Request): string | null {
  const raw = req.headers['x-guest-session'];
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!/^[a-zA-Z0-9_-]{12,64}$/.test(trimmed)) return null;
  return trimmed;
}

function mapAnalysisRow(row: ReturnType<typeof getAnalysisById>): AnalysisHistoryItem | null {
  if (!row) return null;
  const parsed = JSON.parse(row.result_json) as AnalysisResult;
  return {
    id: row.id,
    resumeFilename: row.resume_filename,
    jobRole: row.job_role,
    overallScore: row.overall_score,
    matchedCount: row.matched_count,
    requiredCount: row.required_count,
    analysisEngine: row.analysis_engine === 'gemini-ai' ? 'gemini-ai' : 'nlp-taxonomy',
    createdAt: row.created_at,
    result: {
      ...parsed,
      id: row.id,
      createdAt: row.created_at,
    },
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '2mb' }));
  app.use(attachOptionalUser);

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
      database: 'sqlite',
    });
  });

  // Auth routes
  app.post('/api/auth/register', (req, res) => {
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (name.length < 2 || name.length > 80) {
      res.status(400).json({ error: 'Full name must be between 2 and 80 characters.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Password must be at least 8 characters long.' });
      return;
    }

    const existing = findUserByEmail(email);
    if (existing) {
      res.status(409).json({ error: 'An account with this email already exists.' });
      return;
    }

    const passwordHash = hashPassword(password);
    const created = createUser(name, email, passwordHash);
    const token = signAuthToken({ id: created.id, email: created.email });

    res.status(201).json({
      token,
      user: {
        id: created.id,
        name: created.name,
        email: created.email,
        createdAt: created.created_at,
      },
    });
  });

  app.post('/api/auth/login', (req, res) => {
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!isValidEmail(email) || !password) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }

    const user = findUserByEmail(email);
    if (!user || !verifyPassword(password, user.password_hash)) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const token = signAuthToken({ id: user.id, email: user.email });
    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.created_at,
      },
    });
  });

  app.get('/api/auth/me', requireAuth, (req: AuthenticatedRequest, res) => {
    res.json({ user: req.user });
  });

  // PDF text extraction route
  app.post('/api/extract-pdf', (req, res) => {
    upload.single('resume')(req, res, async (uploadErr) => {
      if (uploadErr) {
        if (uploadErr instanceof multer.MulterError && uploadErr.code === 'LIMIT_FILE_SIZE') {
          res.status(400).json({ error: 'Resume PDF exceeds the 5MB size limit.' });
          return;
        }
        res.status(400).json({ error: uploadErr.message || 'Invalid file upload.' });
        return;
      }

      const file = req.file;
      if (!file) {
        res.status(400).json({ error: 'Please select a PDF resume file to upload.' });
        return;
      }

      // Check %PDF- magic signature
      const header = file.buffer.subarray(0, 5).toString('ascii');
      if (header !== '%PDF-') {
        res.status(400).json({
          error: 'The uploaded file is not a valid PDF document (invalid PDF signature).',
        });
        return;
      }

      try {
        const extracted = await extractText(new Uint8Array(file.buffer), { mergePages: true });
        const rawText = (typeof extracted.text === 'string' ? extracted.text : '')
          .replace(/\u0000/g, '')
          .replace(/[ \t]+\n/g, '\n')
          .replace(/\n{3,}/g, '\n\n')
          .trim();

        if (rawText.length < 30) {
          res.status(422).json({
            error:
              'Could not extract readable text from this PDF. It may be a scanned image-only PDF or encrypted file.',
          });
          return;
        }

        res.json({
          filename: path.basename(file.originalname),
          text: rawText,
          pageCount: extracted.totalPages || 1,
          characterCount: rawText.length,
        });
      } catch (err) {
        console.error('PDF extraction error:', err);
        res.status(422).json({
          error: 'Failed to read this PDF file. Please ensure it is not corrupted or password-protected.',
        });
      }
    });
  });

  // Analyze resume vs job description and persist in SQLite
  app.post('/api/analyze', async (req: AuthenticatedRequest, res) => {
    const resumeText = typeof req.body?.resumeText === 'string' ? req.body.resumeText.trim() : '';
    const jobDescription =
      typeof req.body?.jobDescription === 'string' ? req.body.jobDescription.trim() : '';
    const jobRole =
      typeof req.body?.jobRole === 'string' && req.body.jobRole.trim()
        ? req.body.jobRole.trim().slice(0, 100)
        : 'Software Engineer';
    const resumeFilename =
      typeof req.body?.resumeFilename === 'string' && req.body.resumeFilename.trim()
        ? path.basename(req.body.resumeFilename.trim()).slice(0, 120)
        : 'Resume.pdf';

    if (resumeText.length < 40) {
      res.status(400).json({
        error: 'Resume text is too short. Please upload a readable PDF resume or provide at least 40 characters.',
      });
      return;
    }
    if (jobDescription.length < 30) {
      res.status(400).json({
        error: 'Please paste a job description (at least 30 characters) to compare against.',
      });
      return;
    }

    try {
      const result = await runResumeAnalysis({
        resumeFilename,
        resumeText,
        jobDescription,
        jobRole,
      });

      const guestClientId = req.user ? null : getGuestClientId(req);
      const saved = insertAnalysis({
        userId: req.user ? req.user.id : null,
        guestClientId,
        resumeFilename,
        resumeText: resumeText.slice(0, 20000),
        jobRole,
        jobDescription: jobDescription.slice(0, 15000),
        overallScore: result.overallScore,
        matchedCount: result.matchedCount,
        requiredCount: result.requiredCount,
        analysisEngine: result.analysisEngine,
        resultJson: JSON.stringify(result),
      });

      res.json({
        ...result,
        id: saved.id,
        createdAt: saved.created_at,
      });
    } catch (err) {
      console.error('Analysis error:', err);
      res.status(500).json({ error: 'Unable to complete resume analysis. Please try again.' });
    }
  });

  // List saved analyses for authenticated user or guest session
  app.get('/api/analyses', (req: AuthenticatedRequest, res) => {
    if (req.user) {
      const rows = listAnalysesForUser(req.user.id);
      const items = rows.map(mapAnalysisRow).filter(Boolean);
      res.json({ items });
      return;
    }

    const guestId = getGuestClientId(req);
    if (!guestId) {
      res.json({ items: [] });
      return;
    }
    const rows = listAnalysesForGuest(guestId);
    const items = rows.map(mapAnalysisRow).filter(Boolean);
    res.json({ items });
  });

  // Get single analysis with ownership check
  app.get('/api/analyses/:id', (req: AuthenticatedRequest, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid analysis ID.' });
      return;
    }
    const row = getAnalysisById(id);
    if (!row) {
      res.status(404).json({ error: 'Analysis record not found.' });
      return;
    }

    const guestId = getGuestClientId(req);
    const ownsAsUser = req.user && row.user_id === req.user.id;
    const ownsAsGuest = !req.user && row.user_id === null && guestId && row.guest_client_id === guestId;
    if (!ownsAsUser && !ownsAsGuest) {
      res.status(403).json({ error: 'You do not have access to this analysis record.' });
      return;
    }

    res.json({ item: mapAnalysisRow(row) });
  });

  // Delete analysis with ownership check
  app.delete('/api/analyses/:id', (req: AuthenticatedRequest, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid analysis ID.' });
      return;
    }

    if (req.user) {
      const deleted = deleteAnalysisForUser(id, req.user.id);
      if (!deleted) {
        res.status(404).json({ error: 'Analysis record not found.' });
        return;
      }
      res.json({ deleted: true });
      return;
    }

    const guestId = getGuestClientId(req);
    if (!guestId) {
      res.status(401).json({ error: 'Session required to delete this record.' });
      return;
    }
    const deleted = deleteAnalysisForGuest(id, guestId);
    if (!deleted) {
      res.status(404).json({ error: 'Analysis record not found.' });
      return;
    }
    res.json({ deleted: true });
  });

  // Vite dev middleware or static dist serving
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SkillMatch AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start SkillMatch AI server:', err);
  process.exit(1);
});
