import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'zamaron-secret-key-123456';

export function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token missing' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            // Standardizing token validation failure to 401 Unauthorized (forces re-login)
            return res.status(401).json({ error: 'Invalid or expired session token' });
        }
        req.user = user;
        next();
    });
}

export function requireAdmin(req, res, next) {
    if (!req.user) {
        return res.status(401).json({ error: 'Unauthorized user authentication' });
    }

    if (req.user.role !== 'Admin') {
        // Retaining 403 Forbidden for valid sessions that lack adequate access permissions
        return res.status(403).json({ error: 'Access denied: Administrator privileges required' });
    }

    next();
}

import { getDB } from '../database.js';

export async function checkPlanLimit(req, res, next) {
    if (!req.user) {
        return res.status(401).json({ error: 'Authentication required to access scanning services.' });
    }

    try {
        const db = await getDB();
        const user = await db.get('SELECT * FROM users WHERE id = ?', [req.user.id]);
        
        if (!user) {
            return res.status(404).json({ error: 'User account not found.' });
        }

        // Admins, Pro, and Enterprise tiers bypass usage limits
        if (user.role === 'Admin' || user.plan_id === 'pro' || user.plan_id === 'enterprise') {
            return next();
        }

        const scans = user.scans_this_month || 0;
        if (scans >= 10) {
            return res.status(403).json({
                error: 'Monthly scan limit reached',
                limitExceeded: true,
                message: 'You have used all 10 free scans for this month. Upgrade to Zamaron Pro for unlimited security audits.'
            });
        }

        next();
    } catch (err) {
        console.error('[Middleware checkPlanLimit] Error:', err.message);
        res.status(500).json({ error: 'Internal server verification error' });
    }
}
