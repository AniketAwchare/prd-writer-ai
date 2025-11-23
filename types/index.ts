export type TemplateType = 
  | 'feature_launch' 
  | 'platform_capability' 
  | 'integration' 
  | 'experiment';

export interface PRDFormData {
  templateType: TemplateType;
  featureName: string;
  problemStatement: string;
  targetPersona: string;
  proposedSolution: string;
  successMetrics: string;
  constraints: string;
  competitiveContext?: string;
  userResearch?: string;
  technicalConsiderations?: string;
  dependencies?: string;
  openQuestions?: string;
}

export interface PRDSections {
  overview: string;
  problemStatement: string;
  goalsAndMetrics: string;
  personasAndUseCases: string;
  proposedSolution: string;
  requirements: string;
  technicalConsiderations: string;
  launchPlan: string;
  risksAndMitigations: string;
  timeline: string;
}

export interface GeneratePRDResponse {
  prd: PRDSections;
  generationTimeMs: number;
  tokensUsed?: number;
}

export interface RegenerateSectionRequest {
  sectionName: keyof PRDSections;
  additionalContext: string;
  currentPRD: PRDSections;
  originalFormData: PRDFormData;
}

