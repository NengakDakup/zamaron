import express from 'express';
import { scanToken, scanTransaction, scanWallet } from '../controllers/analysisController.js';
import { authenticateToken, checkPlanLimit } from '../middleware/auth.js';

const router = express.Router();

router.post('/token', authenticateToken, checkPlanLimit, scanToken);
router.post('/transaction', authenticateToken, checkPlanLimit, scanTransaction);
router.post('/wallet', authenticateToken, checkPlanLimit, scanWallet);

export default router;
