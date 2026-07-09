import express from 'express';
import { register, login, verify, updateProfile } from '../controllers/authController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Authenticated session routes
router.get('/verify', authenticateToken, verify);
router.put('/profile', authenticateToken, updateProfile);

export default router;
