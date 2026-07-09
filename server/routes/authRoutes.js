import express from 'express';
import { register, login, verify, updateProfile, updatePlan } from '../controllers/authController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Authenticated session routes
router.get('/verify', authenticateToken, verify);
router.put('/profile', authenticateToken, updateProfile);
router.put('/plan', authenticateToken, updatePlan);

export default router;
