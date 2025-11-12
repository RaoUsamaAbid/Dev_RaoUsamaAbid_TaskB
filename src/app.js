import express from 'express';
import scrapeRoutes from './routes/scrapeRoutes.js';

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api', scrapeRoutes);

// Health check
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// 404 handler
app.use((_req, res) => res.status(404).json({ error: 'Not found' }));

export default app;
