export enum ViewState {
  INPUT = 'INPUT',
  DASHBOARD = 'DASHBOARD',
  KNOWLEDGE_BASE = 'KNOWLEDGE_BASE',
  INTERVIEW_PREP = 'INTERVIEW_PREP',
  CASE_STUDY = 'CASE_STUDY'
}

export interface KnowledgeTopic {
  id: string;
  title: string;
  description: string;
  query: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface JDPillar {
  title: string;
  icon: string;
  summary: string;
  keySkills: string[];
}

export interface JobAnalysis {
  roleTitle: string;
  summary: string;
  pillars: JDPillar[];
  fitCheck: string[];
  knowledgeTopics: KnowledgeTopic[];
}