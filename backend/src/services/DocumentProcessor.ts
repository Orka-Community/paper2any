import { v4 as uuidv4 } from 'uuid';
import type { ProcessRequest, ProcessResult } from '../types/index.js';
import { LLMService } from './LLMService.js';
import { FormatService } from './FormatService.js';

export class DocumentProcessor {
  constructor(
    private llm: LLMService,
    private formatService: FormatService
  ) {}

  async process(request: ProcessRequest): Promise<ProcessResult> {
    const startTime = Date.now();
    const { text, images, outputFormat } = request;

    const prompt = this.formatService.getPrompt(outputFormat);
    const output = await this.llm.processMultimodal(prompt, text, images);

    return {
      id: uuidv4(),
      format: outputFormat,
      output,
      metadata: {
        textLength: text?.length || 0,
        imageCount: images?.length || 0,
        processingTime: Date.now() - startTime,
      },
    };
  }
}
