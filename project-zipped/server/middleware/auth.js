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
