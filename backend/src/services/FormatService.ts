import type { OutputFormat, FormatInfo } from '../types/index.js';

export class FormatService {
  private formats: FormatInfo[] = [
    { id: 'markdown', name: 'Markdown', description: 'Structured markdown document' },
    { id: 'json', name: 'JSON', description: 'Structured JSON data' },
    { id: 'summary', name: 'Summary', description: 'Executive summary' },
    { id: 'slides', name: 'Slides', description: 'Presentation outline' },
  ];

  private prompts: Record<OutputFormat, string> = {
    markdown: `Convert this document into well-structured Markdown format. Include:
- Clear headings and subheadings
- Bullet points for key information
- Code blocks if applicable
- Tables for structured data
Output only the markdown content.`,

    json: `Extract structured information from this document as JSON. Include:
- title: Document title
- authors: List of authors if present
- abstract: Summary or abstract
- sections: Array of section objects with title and content
- figures: Array of figure descriptions
- references: Array of citations if present
Output only valid JSON.`,

    summary: `Create an executive summary of this document. Include:
- Main thesis or purpose
- Key findings or arguments
- Methodology if applicable
- Conclusions
- Implications
Keep it concise but comprehensive (300-500 words).`,

    slides: `Create a presentation from this document as a JSON array of slides.
Each slide must have:
- "title": slide title
- "content": array of bullet points (strings)
- "type": one of "title", "content", "section", "conclusion"

Example format:
[
  {"type": "title", "title": "Presentation Title", "content": ["Subtitle or author"]},
  {"type": "section", "title": "Introduction", "content": ["Key point 1", "Key point 2"]},
  {"type": "content", "title": "Details", "content": ["Detail 1", "Detail 2", "Detail 3"]},
  {"type": "conclusion", "title": "Conclusion", "content": ["Summary point"]}
]

Create 6-10 slides. Output ONLY valid JSON array, no markdown or explanation.`,
  };

  getFormats(): FormatInfo[] {
    return this.formats;
  }

  getPrompt(format: OutputFormat): string {
    return this.prompts[format] || this.prompts.markdown;
  }
}
