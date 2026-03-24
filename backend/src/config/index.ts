import 'dotenv/config';

export const config = {
  port: parseInt(process.env.PORT || '4003', 10),
  openaiApiKey: process.env.OPENAI_API_KEY!,
} as const;
