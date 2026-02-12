export interface QuestionChoice {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  question: string;
  choices: QuestionChoice[];
  correctAnswer: string;
}

export interface Video {
  type: 'video';
  id: number;
  storageIdentifier: string;
  title: string;
  description: string | null;
  transcodingStatus: 'pending' | 'processing' | 'completed' | 'failed' | null;
  availableQualities: string[];
  hasThumbnail: boolean;
  thumbnailUrl?: string;
  isPublished: boolean;
  isGlobal: boolean;
  questions: Question[] | null;
  videoUrls?: {
    original: string | null;
    '720p': string | null;
    '1080p': string | null;
    '4k': string | null;
    hls: string | null;
  };
  createdAt: string | null;
  updatedAt: string | null;
}

export interface Pdf {
  type: 'pdf';
  id: number;
  storageIdentifier: string;
  title: string;
  description: string | null;
  hasThumbnail: boolean;
  thumbnailUrl?: string;
  isPublished: boolean;
  isGlobal: boolean;
  questions: Question[] | null;
  pdfUrl: string;
  createdAt: string | null;
  updatedAt: string | null;
}

export type ContentItem = Video | Pdf;
