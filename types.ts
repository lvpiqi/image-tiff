export enum ConversionStatus {
  IDLE = 'idle',
  PENDING = 'pending',
  UPLOADING = 'uploading',
  CONVERTING = 'converting',
  COMPLETED = 'completed',
  ERROR = 'error'
}

export interface ConversionFile {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
  status: ConversionStatus;
  progress: number;
  downloadUrl?: string;
  previewUrl?: string;
  error?: string;
}
