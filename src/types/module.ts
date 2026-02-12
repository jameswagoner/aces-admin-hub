import { Video, Pdf } from "./content";

export interface ModuleStepVideo {
  type: 'video';
  order: number;
  isAvailable: boolean;
  content: Omit<Video, 'type'>;
}

export interface ModuleStepPdf {
  type: 'pdf';
  order: number;
  isAvailable: boolean;
  content: Omit<Pdf, 'type'>;
}

export type ModuleStep = ModuleStepVideo | ModuleStepPdf;

export interface Module {
  id: number;
  title: string;
  description: string | null;
  isPublished: boolean;
  isGlobal: boolean;
  isPreset: boolean;
  steps: ModuleStep[];
  createdAt: string | null;
  updatedAt: string | null;
}
