import http from 'http';
import express from 'express';
import cors from 'cors';
import { config } from './config.js';
import chatRouter from './routes/chat.js';
import quizRouter from './routes/quiz.js';
import businessPlanRouter from './routes/businessPlan.js';

const app = express();

app.use(cors({ origin: config.corsOrigins }));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    aiConfigured: Boolean(config.groq.apiKey),
    model: config.groq.model,
  });
});

app.use('/api', chatRouter);
app.use('/api', quizRouter);
app.use('/api', businessPlanRouter);

/** Start on the configured port, moving to the next one if it's already taken. */
function start(port) {
  const server = http.createServer(app);

  server.listen(port, () => {
    console.log(`\n✨ TARA backend running at http://localhost:${port}`);
    console.log(`   Model: ${config.groq.model} (Groq)`);
    console.log('   POST /api/tara · POST /api/quiz/generate · POST /api/business/plan · GET /api/health\n');
    if (!config.groq.apiKey) {
      console.warn('⚠️  GROQ_API_KEY not set — chat, quiz and business plans will use fallback content.\n');
    }
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`⚠️  Port ${port} busy, trying ${port + 1}...`);
      start(port + 1);
    } else {
      throw err;
    }
  });
}

start(config.port);
