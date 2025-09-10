export interface PDFDocument {
  id: string;
  name: string;
  size: number;
  uploadedAt: Date;
  content: string;
  pageCount: number;
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  documentId?: string;
  pageReferences?: number[];
  answerType?: 'quick' | 'detailed' | 'exam' | 'quiz';
}

export interface UploadProgress {
  progress: number;
  status: 'idle' | 'uploading' | 'processing' | 'completed' | 'error';
  error?: string;
}

export interface LearningMode {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  pageReference: number;
}