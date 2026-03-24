import { OpenAIAdapter } from '@orka-js/openai';
import type { LLMAdapter, ContentPart } from '@orka-js/core';

/**
 * LLMService - Uses OrkaJS Multimodal support (ContentPart)
 * 
 * Best Practices Applied:
 * - Uses @orka-js/openai scoped package for tree-shaking
 * - Implements multimodal content with ContentPart types
 * - Configures timeout to prevent hanging requests
 * - Uses gpt-4o model for vision capabilities
 * 
 * @example
 * ```typescript
 * import type { ContentPart } from '@orka-js/core';
 * const content: ContentPart[] = [
 *   { type: 'text', text: 'Describe this image' },
 *   { type: 'image_base64', data: base64Data, mimeType: 'image/png' }
 * ];
 * await llm.generate('', { messages: [{ role: 'user', content }] });
 * ```
 */
export class LLMService {
  private adapter: OpenAIAdapter;

  constructor(apiKey: string) {
    // Best practice: Use gpt-4o for vision + configure timeout
    this.adapter = new OpenAIAdapter({ 
      apiKey, 
      model: 'gpt-4o',
      timeoutMs: 60000 // Longer timeout for multimodal processing
    });
  }

  getAdapter(): LLMAdapter {
    return this.adapter;
  }

  async processMultimodal(
    systemPrompt: string,
    text?: string,
    images?: string[]
  ): Promise<string> {
    // Best practice: Build multimodal content with ContentPart types
    const content: ContentPart[] = [];

    content.push({ type: 'text', text: systemPrompt });

    if (text) {
      content.push({ type: 'text', text: `\n\nDocument content:\n${text}` });
    }

    // Best practice: Use image_base64 ContentPart for vision processing
    if (images && images.length > 0) {
      for (const image of images) {
        const base64Data = image.replace(/^data:image\/\w+;base64,/, '');
        content.push({ type: 'image_base64', data: base64Data, mimeType: 'image/png' });
      }
    }

    const result = await this.adapter.generate('', {
      messages: [{ role: 'user', content }],
    });

    return result.content;
  }
}
