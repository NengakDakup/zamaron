import express from 'express';
import { scanToken, scanTransaction } from '../controllers/analysisController.js';

const router = express.Router();

router.post('/token', scanToken);
router.post('/transaction', scanTransaction);

export default router;
