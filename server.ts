import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import type { AdvisorApiRequest, AdvisorSessionState, LanguageCode } from './src/types/advisor';
import { processFarmerQuery } from './server/advisorEngine';
import { CROP_CATALOG } from './server/knowledgeBase';
import { isOptionalGeminiConfigured } from './server/geminiOptional';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';

function isValidLanguage(value: unknown): value is LanguageCode {
  return value === 'te' || value === 'en' || value === 'hi';
}

function sanitizeSession(raw: unknown): AdvisorSessionState {
  if (!raw || typeof raw !== 'object') {
    return { cropId: null, symptomId: null, durationText: null, stage: 'initial' };
  }
  const s = raw as Partial<AdvisorSessionState>;
  const validStages: AdvisorSessionState['stage'][] = [
    'initial',
    'awaiting_crop',
    'awaiting_symptom',
    'awaiting_duration',
    'guidance_ready',
  ];
  return {
    cropId: typeof s.cropId === 'string' ? (s.cropId as AdvisorSessionState['cropId']) : null,
    symptomId:
      typeof s.symptomId === 'string' ? (s.symptomId as AdvisorSessionState['symptomId']) : null,
    durationText: typeof s.durationText === 'string' ? s.durationText.slice(0, 140) : null,
    stage: validStages.includes(s.stage as AdvisorSessionState['stage'])
      ? (s.stage as AdvisorSessionState['stage'])
      : 'initial',
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  // Health check endpoint (never exposes secrets)
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      app: 'RythuMitra AI',
      mode: isOptionalGeminiConfigured() ? 'local+gemini' : 'local',
      offlineKnowledgeBaseReady: true,
    });
  });

  // Curated local crop catalog endpoint
  app.get('/api/crops', (_req, res) => {
    const publicCatalog = CROP_CATALOG.map(({ keywords: _keywords, ...rest }) => rest);
    res.json({ crops: publicCatalog });
  });

  // Main agricultural voice/text advisor endpoint
  app.post('/api/advise', async (req, res) => {
    try {
      const body = req.body as Partial<AdvisorApiRequest>;
      const transcript = typeof body.transcript === 'string' ? body.transcript.slice(0, 600) : '';
      const language: LanguageCode = isValidLanguage(body.language) ? body.language : 'en';
      const session = sanitizeSession(body.session);

      const result = await processFarmerQuery({
        transcript,
        language,
        session,
        inputMethod: body.inputMethod,
      });

      res.json(result);
    } catch (error) {
      console.error('[RythuMitra] Error processing /api/advise:', error);
      res.status(500).json({
        error: 'Unable to process your farm query right now. Please try again.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    } else {
      app.get('*', (_req, res) => {
        res
          .status(503)
          .send('Production bundle not found. Run "npm run build" before starting the server.');
      });
    }
  }

  app.listen(PORT, HOST, () => {
    const modeLabel = isOptionalGeminiConfigured()
      ? 'Local Agricultural Knowledge Base + Optional Gemini'
      : 'Local Agricultural Knowledge Base (No API Key Required)';
    console.log(`RythuMitra AI listening on http://${HOST}:${PORT} [${modeLabel}]`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start RythuMitra AI server:', err);
  process.exit(1);
});
