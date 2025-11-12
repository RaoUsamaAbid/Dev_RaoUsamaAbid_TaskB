import express from 'express';
import { scrapeHandler } from '../controllers/scrapeController.js';

const router = express.Router();

// GET /api/scrape?url=...
router.get('/scrape', scrapeHandler);

export default router;
