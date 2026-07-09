import express from 'express';
import cors from 'cors';
import { initDB } from './database.js';

// Route module imports
import authRoutes from './routes/authRoutes.js';
import courseRoutes from './routes/courseRoutes.js';
import analysisRoutes from './routes/analysisRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Global Middleware
app.use(cors());
app.use(express.json());

// Initialize SQLite database
initDB().catch((err) => {
    console.error('Failed to initialize database:', err);
});

// Mounting Router Middleware
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/courses', courseRoutes);
app.use('/api/v1/analyze', analysisRoutes);
app.use('/api/v1/admin', adminRoutes);

// Health check endpoint
app.get('/api/v1/health', (req, res) => {
    res.json({ status: 'Online', threatLevel: 'Normal', timestamp: new Date() });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Zamaron engine server running on http://localhost:${PORT}`);
});
export default app;
