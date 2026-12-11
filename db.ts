import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DATA_DIR = path.resolve(process.cwd(), 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_PATH = path.join(DATA_DIR, 'skillmatch.db');
const db = new DatabaseSync(DB_PATH);

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS analyses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    guest_client_id TEXT,
    resume_filename TEXT NOT NULL,
    resume_text TEXT NOT NULL,
    job_role TEXT NOT NULL,
    job_description TEXT NOT NULL,
    overall_score INTEGER NOT NULL,
    matched_count INTEGER NOT NULL,
    required_count INTEGER NOT NULL,
    analysis_engine TEXT NOT NULL,
    result_json TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE INDEX IF NOT EXISTS idx_analyses_user_created ON analyses(user_id, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_analyses_guest_created ON analyses(guest_client_id, created_at DESC);
`);

export interface DbUserRow {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  created_at: string;
}

export interface DbAnalysisRow {
  id: number;
  user_id: number | null;
  guest_client_id: string | null;
  resume_filename: string;
  resume_text: string;
  job_role: string;
  job_description: string;
  overall_score: number;
  matched_count: number;
  required_count: number;
  analysis_engine: string;
  result_json: string;
  created_at: string;
}

export function createUser(name: string, email: string, passwordHash: string): DbUserRow {
  const stmt = db.prepare(
    'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?) RETURNING id, name, email, password_hash, created_at'
  );
  return stmt.get(name, email.toLowerCase(), passwordHash) as unknown as DbUserRow;
}

export function findUserByEmail(email: string): DbUserRow | undefined {
  const stmt = db.prepare(
    'SELECT id, name, email, password_hash, created_at FROM users WHERE email = ?'
  );
  return stmt.get(email.toLowerCase()) as unknown as DbUserRow | undefined;
}

export function findUserById(id: number): DbUserRow | undefined {
  const stmt = db.prepare(
    'SELECT id, name, email, password_hash, created_at FROM users WHERE id = ?'
  );
  return stmt.get(id) as unknown as DbUserRow | undefined;
}

export function insertAnalysis(params: {
  userId: number | null;
  guestClientId: string | null;
  resumeFilename: string;
  resumeText: string;
  jobRole: string;
  jobDescription: string;
  overallScore: number;
  matchedCount: number;
  requiredCount: number;
  analysisEngine: string;
  resultJson: string;
}): DbAnalysisRow {
  const stmt = db.prepare(`
    INSERT INTO analyses (
      user_id, guest_client_id, resume_filename, resume_text,
      job_role, job_description, overall_score, matched_count,
      required_count, analysis_engine, result_json
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    RETURNING *
  `);
  return stmt.get(
    params.userId,
    params.guestClientId,
    params.resumeFilename,
    params.resumeText,
    params.jobRole,
    params.jobDescription,
    params.overallScore,
    params.matchedCount,
    params.requiredCount,
    params.analysisEngine,
    params.resultJson
  ) as unknown as DbAnalysisRow;
}

export function listAnalysesForUser(userId: number): DbAnalysisRow[] {
  const stmt = db.prepare(
    'SELECT * FROM analyses WHERE user_id = ? ORDER BY datetime(created_at) DESC, id DESC LIMIT 50'
  );
  return stmt.all(userId) as unknown as DbAnalysisRow[];
}

export function listAnalysesForGuest(guestClientId: string): DbAnalysisRow[] {
  const stmt = db.prepare(
    'SELECT * FROM analyses WHERE user_id IS NULL AND guest_client_id = ? ORDER BY datetime(created_at) DESC, id DESC LIMIT 25'
  );
  return stmt.all(guestClientId) as unknown as DbAnalysisRow[];
}

export function getAnalysisById(id: number): DbAnalysisRow | undefined {
  const stmt = db.prepare('SELECT * FROM analyses WHERE id = ?');
  return stmt.get(id) as unknown as DbAnalysisRow | undefined;
}

export function deleteAnalysisForUser(id: number, userId: number): boolean {
  const stmt = db.prepare('DELETE FROM analyses WHERE id = ? AND user_id = ?');
  const info = stmt.run(id, userId);
  return info.changes > 0;
}

export function deleteAnalysisForGuest(id: number, guestClientId: string): boolean {
  const stmt = db.prepare('DELETE FROM analyses WHERE id = ? AND user_id IS NULL AND guest_client_id = ?');
  const info = stmt.run(id, guestClientId);
  return info.changes > 0;
}

export default db;
