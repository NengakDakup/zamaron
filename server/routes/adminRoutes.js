import express from 'express';
import { listUsers, editUser, listPlans, editPlan, listLogs, clearLogs } from '../controllers/adminController.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Apply auth and admin check universally to all admin routes
router.use(authenticateToken, requireAdmin);

// User Directory paths
router.get('/users', listUsers);
router.put('/users/:id', editUser);

// Plan Configurator paths
router.get('/plans', listPlans);
router.put('/plans/:id', editPlan);

// System logs audit trails paths
router.get('/logs', listLogs);
router.delete('/logs', clearLogs);

export default router;
