export type Role = 'user' | 'model';

export type VisualizationType = 'hierarchy' | 'nlp_pipeline' | 'ethics_radar' | 'none';

export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: Date;
  visualization?: VisualizationType;
  isStreaming?: boolean;
}

export interface CourseModule {
  id: string;
  title: string;
  description: string;
  tags: string[];
}

export interface Feedback {
  messageId: string;
  type: 'up' | 'down';
}
