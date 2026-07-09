import express from 'express';
import { listCourses, getCourse, addCourse, editCourse, removeCourse } from '../controllers/courseController.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Public reads
router.get('/', listCourses);
router.get('/:id', getCourse);

// Admin-only updates
router.post('/', authenticateToken, requireAdmin, addCourse);
router.put('/:id', authenticateToken, requireAdmin, editCourse);
router.delete('/:id', authenticateToken, requireAdmin, removeCourse);

export default router;
