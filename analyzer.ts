import { GoogleGenAI, Type } from '@google/genai';
import type {
  AnalysisResult,
  CategoryScore,
  ExtractedResumeProfile,
  SkillRecommendation,
} from '../src/types.ts';
import {
  buildFallbackRecommendation,
  extractResumeSections,
  extractSkillsFromText,
  getSkillCategoryLabel,
  TAXONOMY_MAP,
  type SkillCategoryKey,
} from './taxonomy.ts';

interface GeminiStructuredAnalysis {
  technicalSkills: string[];
  programmingLanguages: string[];
  frameworksAndTools: string[];
  softSkills: string[];
  education: string[];
  projects: string[];
  workExperience: string[];
  jobRequiredSkills: string[];
  summary: string;
  missingSkillRoadmaps: Array<{
    skill: string;
    category: string;
    whyItMatters: string;
    learningTopics: string[];
    roadmapSteps: string[];
    estimatedWeeks: number;
  }>;
}

function canonicalizeSkill(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const direct = TAXONOMY_MAP.get(trimmed.toLowerCase());
  if (direct) return direct.canonical;
  // Check aliases
  const lower = trimmed.toLowerCase();
  for (const def of TAXONOMY_MAP.values()) {
    if (def.aliases.includes(lower)) {
      return def.canonical;
    }
  }
  return trimmed;
}

function dedupeSkills(items: string[]): string[] {
  const seen = new Map<string, string>();
  for (const raw of items) {
    const canonical = canonicalizeSkill(raw);
    if (!canonical) continue;
    const key = canonical.toLowerCase();
    if (!seen.has(key)) {
      seen.set(key, canonical);
    }
  }
  return Array.from(seen.values());
}

function computeDeterministicComparison(params: {
  resumeFilename: string;
  jobRole: string;
  jobDescription: string;
  extractedProfile: ExtractedResumeProfile;
  jobRequiredSkills: string[];
  summary: string;
  aiRecommendations: SkillRecommendation[];
  analysisEngine: 'gemini-ai' | 'nlp-taxonomy';
  aiNotice?: string;
}): AnalysisResult {
  const resumeAll = dedupeSkills([
    ...params.extractedProfile.programmingLanguages,
    ...params.extractedProfile.frameworksAndTools,
    ...params.extractedProfile.technicalSkills,
    ...params.extractedProfile.softSkills,
  ]);
  const resumeSet = new Set(resumeAll.map((s) => s.toLowerCase()));

  const requiredList = dedupeSkills(params.jobRequiredSkills);
  const requiredSet = new Set(requiredList.map((s) => s.toLowerCase()));

  const matchingSkills: string[] = [];
  const missingSkills: string[] = [];

  for (const reqSkill of requiredList) {
    if (resumeSet.has(reqSkill.toLowerCase())) {
      matchingSkills.push(reqSkill);
    } else {
      missingSkills.push(reqSkill);
    }
  }

  const additionalSkills = resumeAll.filter((s) => !requiredSet.has(s.toLowerCase()));

  const matchedCount = matchingSkills.length;
  const requiredCount = requiredList.length;
  const overallScore = requiredCount > 0 ? Math.round((matchedCount / requiredCount) * 100) : 0;

  // Deterministic category breakdown
  const categoryDefinitions: Array<{ key: SkillCategoryKey; label: string }> = [
    { key: 'programmingLanguages', label: 'Programming Languages' },
    { key: 'frameworksAndTools', label: 'Frameworks & Tools' },
    { key: 'technicalSkills', label: 'Technical Skills' },
    { key: 'softSkills', label: 'Soft Skills' },
  ];

  const categoryScores: CategoryScore[] = categoryDefinitions.map(({ key, label }) => {
    const reqInCat = requiredList.filter((s) => getSkillCategoryLabel(s) === key);
    const matchedInCat = reqInCat.filter((s) => resumeSet.has(s.toLowerCase()));
    const matchPercentage =
      reqInCat.length > 0 ? Math.round((matchedInCat.length / reqInCat.length) * 100) : 100;
    return {
      category: label,
      matchedCount: matchedInCat.length,
      requiredCount: reqInCat.length,
      matchPercentage,
    };
  });

  // Build recommendations strictly for missingSkills
  const aiRecMap = new Map<string, SkillRecommendation>();
  for (const rec of params.aiRecommendations) {
    aiRecMap.set(canonicalizeSkill(rec.skill).toLowerCase(), rec);
  }

  const recommendations: SkillRecommendation[] = missingSkills.map((missingSkill) => {
    const aiMatch = aiRecMap.get(missingSkill.toLowerCase());
    if (
      aiMatch &&
      aiMatch.whyItMatters &&
      aiMatch.learningTopics?.length > 0 &&
      aiMatch.roadmapSteps?.length > 0
    ) {
      return {
        skill: missingSkill,
        category: aiMatch.category || 'Role Requirement',
        whyItMatters: aiMatch.whyItMatters,
        learningTopics: aiMatch.learningTopics.slice(0, 5),
        roadmapSteps: aiMatch.roadmapSteps.slice(0, 5),
        estimatedWeeks: Math.max(1, Math.min(8, Number(aiMatch.estimatedWeeks) || 2)),
      };
    }
    return buildFallbackRecommendation(missingSkill);
  });

  return {
    resumeFilename: params.resumeFilename,
    jobRole: params.jobRole,
    jobDescriptionPreview:
      params.jobDescription.length > 260
        ? `${params.jobDescription.slice(0, 260)}...`
        : params.jobDescription,
    overallScore,
    matchedCount,
    requiredCount,
    analysisEngine: params.analysisEngine,
    aiNotice: params.aiNotice,
    summary: params.summary,
    extractedProfile: params.extractedProfile,
    jobRequiredSkills: requiredList,
    matchingSkills,
    missingSkills,
    additionalSkills,
    categoryScores,
    recommendations,
    createdAt: new Date().toISOString(),
  };
}

async function analyzeWithGemini(
  resumeText: string,
  jobDescription: string,
  jobRole: string
): Promise<GeminiStructuredAnalysis> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY_NOT_CONFIGURED');
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const prompt = `Analyze the following candidate resume against the target job role and job description.
Be strictly factual: only extract skills, education, projects, and work experience that actually appear in the resume text, and only extract required/preferred skills that actually appear in the job description.
Target Job Role: ${jobRole}

RESUME TEXT:
"""
${resumeText.slice(0, 14000)}
"""

JOB DESCRIPTION:
"""
${jobDescription.slice(0, 8000)}
"""

Return structured JSON with:
1. Extracted resume profile: technicalSkills, programmingLanguages, frameworksAndTools, softSkills, education, projects, workExperience.
2. jobRequiredSkills: exact list of normalized skills/tools/languages/soft-skills requested in the job description.
3. summary: concise 2-3 sentence objective assessment of candidate fit, strengths, and key gaps.
4. missingSkillRoadmaps: for skills required by the job description that are missing from the resume, provide whyItMatters, 3-4 learningTopics, a 4-step beginner-friendly roadmapSteps array, and estimatedWeeks (integer 1-6).`;

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: prompt,
    config: {
      systemInstruction:
        'You are an accurate technical recruiter and NLP resume parser. Extract only verified skills present in the provided text. Use standard canonical skill names (e.g., Python, TypeScript, React, FastAPI, SQL, Docker, Machine Learning).',
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          technicalSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
          programmingLanguages: { type: Type.ARRAY, items: { type: Type.STRING } },
          frameworksAndTools: { type: Type.ARRAY, items: { type: Type.STRING } },
          softSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
          education: { type: Type.ARRAY, items: { type: Type.STRING } },
          projects: { type: Type.ARRAY, items: { type: Type.STRING } },
          workExperience: { type: Type.ARRAY, items: { type: Type.STRING } },
          jobRequiredSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
          summary: { type: Type.STRING },
          missingSkillRoadmaps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                skill: { type: Type.STRING },
                category: { type: Type.STRING },
                whyItMatters: { type: Type.STRING },
                learningTopics: { type: Type.ARRAY, items: { type: Type.STRING } },
                roadmapSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
                estimatedWeeks: { type: Type.INTEGER },
              },
            },
          },
        },
      },
    },
  });

  const text = (response.text ?? '{}').trim();
  return JSON.parse(text) as GeminiStructuredAnalysis;
}

export async function runResumeAnalysis(params: {
  resumeFilename: string;
  resumeText: string;
  jobDescription: string;
  jobRole: string;
}): Promise<AnalysisResult> {
  // Always run deterministic taxonomy extraction first as baseline & verification anchor
  const nlpResumeSkills = extractSkillsFromText(params.resumeText);
  const nlpResumeSections = extractResumeSections(params.resumeText);
  const nlpJdSkills = extractSkillsFromText(params.jobDescription);

  try {
    const gemini = await analyzeWithGemini(
      params.resumeText,
      params.jobDescription,
      params.jobRole
    );

    const extractedProfile: ExtractedResumeProfile = {
      programmingLanguages: dedupeSkills([
        ...(gemini.programmingLanguages || []),
        ...nlpResumeSkills.programmingLanguages,
      ]),
      frameworksAndTools: dedupeSkills([
        ...(gemini.frameworksAndTools || []),
        ...nlpResumeSkills.frameworksAndTools,
      ]),
      technicalSkills: dedupeSkills([
        ...(gemini.technicalSkills || []),
        ...nlpResumeSkills.technicalSkills,
      ]),
      softSkills: dedupeSkills([
        ...(gemini.softSkills || []),
        ...nlpResumeSkills.softSkills,
      ]),
      education:
        gemini.education && gemini.education.length > 0
          ? gemini.education.slice(0, 5)
          : nlpResumeSections.education,
      projects:
        gemini.projects && gemini.projects.length > 0
          ? gemini.projects.slice(0, 6)
          : nlpResumeSections.projects,
      workExperience:
        gemini.workExperience && gemini.workExperience.length > 0
          ? gemini.workExperience.slice(0, 6)
          : nlpResumeSections.workExperience,
    };

    const jobRequiredSkills = dedupeSkills([
      ...(gemini.jobRequiredSkills || []),
      ...nlpJdSkills.allSkills,
    ]);

    return computeDeterministicComparison({
      resumeFilename: params.resumeFilename,
      jobRole: params.jobRole,
      jobDescription: params.jobDescription,
      extractedProfile,
      jobRequiredSkills,
      summary:
        gemini.summary ||
        `Compared candidate resume (${params.resumeFilename}) against the ${params.jobRole} requirements.`,
      aiRecommendations: gemini.missingSkillRoadmaps || [],
      analysisEngine: 'gemini-ai',
    });
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : 'Unknown AI error';
    const isMissingKey = errMsg === 'GEMINI_API_KEY_NOT_CONFIGURED';

    const extractedProfile: ExtractedResumeProfile = {
      programmingLanguages: nlpResumeSkills.programmingLanguages,
      frameworksAndTools: nlpResumeSkills.frameworksAndTools,
      technicalSkills: nlpResumeSkills.technicalSkills,
      softSkills: nlpResumeSkills.softSkills,
      education: nlpResumeSections.education,
      projects: nlpResumeSections.projects,
      workExperience: nlpResumeSections.workExperience,
    };

    const requiredSkills = nlpJdSkills.allSkills;
    const resumeCount = nlpResumeSkills.allSkills.length;
    const reqCount = requiredSkills.length;
    const resumeSet = new Set(nlpResumeSkills.allSkills.map((s) => s.toLowerCase()));
    const matchCount = requiredSkills.filter((s) => resumeSet.has(s.toLowerCase())).length;
    const pct = reqCount > 0 ? Math.round((matchCount / reqCount) * 100) : 0;

    const summary =
      reqCount > 0
        ? `Extracted ${resumeCount} verified skills from ${params.resumeFilename} and compared against ${reqCount} required skills for ${params.jobRole}. The candidate matches ${matchCount} of ${reqCount} target requirements (${pct}%).`
        : `Extracted ${resumeCount} skills from ${params.resumeFilename}, though no recognized technical or soft skills were detected in the pasted job description. Try pasting a more detailed job description with specific tools or qualifications.`;

    const aiNotice = isMissingKey
      ? 'Analyzed using the built-in NLP Skill Taxonomy Engine. Add GEMINI_API_KEY in server secrets for LLM semantic extraction.'
      : 'Analyzed using the built-in NLP Skill Taxonomy Engine (Gemini API temporarily unavailable).';

    return computeDeterministicComparison({
      resumeFilename: params.resumeFilename,
      jobRole: params.jobRole,
      jobDescription: params.jobDescription,
      extractedProfile,
      jobRequiredSkills: requiredSkills,
      summary,
      aiRecommendations: [],
      analysisEngine: 'nlp-taxonomy',
      aiNotice,
    });
  }
}
