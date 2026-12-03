export type CareerId =
  | 'data-analyst'
  | 'product-manager'
  | 'ux-designer'
  | 'software-developer';

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export type SkillName =
  | 'Analysis'
  | 'Creativity'
  | 'Communication'
  | 'Technical'
  | 'Problem-Solving';

export type ScreenStage = 'landing' | 'intake' | 'arena' | 'results';

export type AgentStepId =
  | 'analyzing_profile'
  | 'generating_task'
  | 'evaluating_answer'
  | 'adapting_difficulty'
  | 'calculating_fit_score';

export type AgentStepStatus = 'pending' | 'running' | 'done';

export interface AgentTimelineStep {
  id: AgentStepId;
  label: string;
  loopPhase: string;
  status: AgentStepStatus;
  detail: string;
}

export interface EvaluationCriterion {
  id: string;
  label: string;
  keywords: string[];
  skill: SkillName;
  strengthFeedback: string;
  improvementFeedback: string;
}

export interface TaskTableArtifact {
  type: 'table';
  title: string;
  headers: string[];
  rows: string[][];
}

export interface TaskCodeArtifact {
  type: 'code';
  title: string;
  language: string;
  code: string;
}

export interface TaskQuoteArtifact {
  type: 'quotes';
  title: string;
  items: { source: string; text: string }[];
}

export type TaskArtifact = TaskTableArtifact | TaskCodeArtifact | TaskQuoteArtifact;

export interface TaskVariant {
  difficulty: DifficultyLevel;
  title: string;
  scenario: string;
  instruction: string;
  artifact?: TaskArtifact;
  hint: string;
  sampleAnswer: string;
  criteria: EvaluationCriterion[];
}

export interface TaskSlot {
  slotIndex: 0 | 1 | 2;
  topic: string;
  variants: Record<DifficultyLevel, TaskVariant>;
}

export interface CareerTrack {
  id: CareerId;
  title: string;
  oneLineDescription: string;
  previewTag: string;
  iconName: 'BarChart3' | 'Layers' | 'PenTool' | 'Code2';
  skillWeights: Record<SkillName, number>;
  tasks: [TaskSlot, TaskSlot, TaskSlot];
}

export type AdaptationAction = 'raised' | 'hint' | 'steady';

export interface TaskEvaluation {
  taskSlotIndex: number;
  taskTitle: string;
  difficulty: DifficultyLevel;
  score: number;
  summary: string;
  strengths: string[];
  improvements: string[];
  matchedCriteriaIds: string[];
  skillPoints: Record<SkillName, number>;
  adaptation: AdaptationAction;
  adaptationBadge: string;
  usedLiveLlm: boolean;
}

export interface IntakeProfile {
  interestArea: string;
  experienceLevel: 'beginner' | 'intermediate' | 'advanced';
  startingDifficulty: DifficultyLevel;
}

export interface AlternativeCareerRecommendation {
  careerId: CareerId;
  title: string;
  reason: string;
  matchHint: string;
}

export interface TrialResults {
  fitScore: number;
  verdict: 'Strong Match' | 'Worth Exploring' | 'Not Your Fit Yet';
  verdictDescription: string;
  skills: { skill: SkillName; score: number; fullMark: 100 }[];
  evaluations: TaskEvaluation[];
  recommendations: AlternativeCareerRecommendation[];
}
