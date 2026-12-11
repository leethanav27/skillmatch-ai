export interface UserProfile {
  id: number;
  name: string;
  email: string;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: UserProfile;
}

export interface ExtractedResumeProfile {
  technicalSkills: string[];
  programmingLanguages: string[];
  frameworksAndTools: string[];
  softSkills: string[];
  education: string[];
  projects: string[];
  workExperience: string[];
}

export interface CategoryScore {
  category: string;
  matchedCount: number;
  requiredCount: number;
  matchPercentage: number;
}

export interface SkillRecommendation {
  skill: string;
  category: string;
  whyItMatters: string;
  learningTopics: string[];
  roadmapSteps: string[];
  estimatedWeeks: number;
}

export interface AnalysisResult {
  id?: number;
  resumeFilename: string;
  jobRole: string;
  jobDescriptionPreview: string;
  overallScore: number;
  matchedCount: number;
  requiredCount: number;
  analysisEngine: 'gemini-ai' | 'nlp-taxonomy';
  aiNotice?: string;
  summary: string;
  extractedProfile: ExtractedResumeProfile;
  jobRequiredSkills: string[];
  matchingSkills: string[];
  missingSkills: string[];
  additionalSkills: string[];
  categoryScores: CategoryScore[];
  recommendations: SkillRecommendation[];
  createdAt: string;
}

export interface AnalysisHistoryItem {
  id: number;
  resumeFilename: string;
  jobRole: string;
  overallScore: number;
  matchedCount: number;
  requiredCount: number;
  analysisEngine: 'gemini-ai' | 'nlp-taxonomy';
  createdAt: string;
  result: AnalysisResult;
}

export interface PdfExtractionResponse {
  filename: string;
  text: string;
  pageCount: number;
  characterCount: number;
}
