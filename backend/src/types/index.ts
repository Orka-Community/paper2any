export type OutputFormat = 'markdown' | 'json' | 'summary' | 'slides';

export interface ProcessRequest {
  text?: string;
  images?: string[];
  outputFormat: OutputFormat;
}

export interface ProcessResult {
  id: string;
  format: string;
  output: string;
  metadata: {
    textLength: number;
    imageCount: number;
    processingTime: number;
  };
}

export interface FormatInfo {
  id: string;
  name: string;
  description: string;
}
