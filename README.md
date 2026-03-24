# Paper2Any

> **Multimodal document processing with image understanding**

Transform academic papers and documents into various formats using OrkaJS's multimodal capabilities with image and text understanding.

## Features

- **Multimodal Processing**: Analyze images, charts, and text together
- **Multiple Output Formats**: Markdown, JSON, Summary, Slides
- **Image Understanding**: Extract insights from figures and diagrams
- **Citation Extraction**: Automatic reference parsing

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      User Input                            │
│  ┌──────────────────┐         ┌──────────────────┐         │
│  │   Document Text  │         │     Images       │         │
│  │  (paste/upload)  │         │  (upload files)  │         │
│  └────────┬─────────┘         └────────┬─────────┘         │
└───────────┼──────────────────────────────┼──────────────────┘
            │                              │
            │                              │ (may contain tables,
            │                              │  charts, diagrams)
            │                              │
            └──────────────┬───────────────┘
                           │
                    ┌──────▼──────┐
                    │   OrkaJS    │
                    │  Multimodal │
                    │ ChatMessage │
                    │ (text+image)│
                    └──────┬──────┘
                           │
              ┌────────────┼────────────┐
              │            │            │
       ┌──────▼──────┐ ┌───▼───────────▼──────┐
       │   Text      │ │   Vision Analysis    │
       │   Analysis  │ │  (detects: tables,   │
       │             │ │   charts, diagrams)  │
       └──────┬──────┘ └───────────┬──────────┘
              │                    │
              └────────────┬───────┘
                           │
                    ┌──────▼──────┐
                    │   Output    │
                    │  Generator  │
                    └─────────────┘
```

## Quick Start

### Docker (Recommended)

```bash
docker-compose up
```

Open http://localhost:3003

### Manual Setup

```bash
# Backend
cd backend
cp .env.example .env
npm install
npm run dev

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/process` | Process document with images |
| GET | `/api/formats` | List available output formats |
| GET | `/api/health` | Health check |

## OrkaJS Code Highlights

```typescript
import { OpenAIAdapter } from '@orka-js/openai';
import type { ChatMessage, ContentPart } from '@orka-js/core';

const llm = new OpenAIAdapter({
  apiKey: process.env.OPENAI_API_KEY,
  model: 'gpt-4o',
});

// Multimodal message with text and images
const message: ChatMessage = {
  role: 'user',
  content: [
    { type: 'text', text: 'Analyze this academic paper and extract key insights' },
    { type: 'image_base64', image_base64: base64Image, media_type: 'image/png' },
  ] as ContentPart[],
};

const result = await llm.chat([message]);
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | OpenAI API key (GPT-4o for vision) | Yes |
| `PORT` | Backend port | No (default: 4003) |

## License

MIT - Built with OrkaJS
