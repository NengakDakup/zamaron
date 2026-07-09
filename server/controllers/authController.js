import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { findUserByEmail, findUserByUsername, createUser, getUserById, updateUser } from '../services/userService.js';

const JWT_SECRET = process.env.JWT_SECRET || 'zamaron-secret-key-123456';

export async function register(req, res) {
    const { username, email, password, walletAddress } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ error: 'Username, email, and password are required' });
    }

    try {
        // Check if email already registered
        const existingEmail = await findUserByEmail(email);
        if (existingEmail) {
            return res.status(409).json({ error: 'Email is already registered' });
        }

        // Check if username already exists
        const existingUsername = await findUserByUsername(username);
        if (existingUsername) {
            return res.status(409).json({ error: 'Username is already taken' });
        }

        // Hash Password
        const passwordHash = await bcrypt.hash(password, 10);

        // Determine initial role
        const role = username.toLowerCase().startsWith('admin') ? 'Admin' : 'User';
        const planId = role === 'Admin' ? 'enterprise' : 'free';

        // Create User record
        const user = await createUser({
            username,
            email,
            passwordHash,
            walletAddress,
            role,
            planId
        });

        // Sign JWT Token
        const token = jwt.sign(
            { id: user.id, username: user.username, role: user.role },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.status(201).json({
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role,
                plan_id: user.plan_id,
                wallet_address: user.wallet_address,
                scans_this_month: 0
            }
        });
    } catch (err) {
        console.error('Registration Error:', err);
        res.status(500).json({ error: 'Internal server registration failure' });
    }
}

export async function login(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }

    try {
        const user = await findUserByEmail(email);
        if (!user) {
            return res.status(401).json({ error: 'Invalid email or password parameters' });
        }

        const validPassword = await bcrypt.compare(password, user.password_hash);
        if (!validPassword) {
            return res.status(401).json({ error: 'Invalid email or password parameters' });
        }

        if (user.status === 'Suspended') {
            return res.status(403).json({ error: 'This account has been suspended by the administrator.' });
        }

        const token = jwt.sign(
            { id: user.id, username: user.username, role: user.role },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role,
                plan_id: user.plan_id,
                wallet_address: user.wallet_address,
                scans_this_month: user.scans_this_month || 0
            }
        });
    } catch (err) {
        console.error('Login Error:', err);
        res.status(500).json({ error: 'Internal server login failure' });
    }
}

export async function verify(req, res) {
    try {
        const user = await getUserById(req.user.id);
        if (!user) {
            return res.status(404).json({ error: 'User profile not found' });
        }

        res.json({
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role,
                plan_id: user.plan_id,
                wallet_address: user.wallet_address,
                scans_this_month: user.scans_this_month || 0
            }
        });
    } catch (err) {
        console.error('Session Verification Error:', err);
        res.status(500).json({ error: 'Session verification failure' });
    }
}

export async function updateProfile(req, res) {
    const { username, password, walletAddress } = req.body;

    if (!username) {
        return res.status(400).json({ error: 'Username is required' });
    }

    try {
        // Check if username already exists for another user
        const existingUsername = await findUserByUsername(username);
        if (existingUsername && existingUsername.id !== req.user.id) {
            return res.status(409).json({ error: 'Username is already taken by another operator' });
        }

        let passwordHash = null;
        if (password) {
            passwordHash = await bcrypt.hash(password, 10);
        }

        const updatedUser = await updateUser(req.user.id, { username, passwordHash, walletAddress });
        res.json({
            user: {
                id: updatedUser.id,
                username: updatedUser.username,
                email: updatedUser.email,
                role: updatedUser.role,
                plan_id: updatedUser.plan_id,
                wallet_address: updatedUser.wallet_address,
                scans_this_month: updatedUser.scans_this_month || 0
            }
        });
    } catch (err) {
        console.error('Profile Update Error:', err);
        res.status(500).json({ error: 'Failed to update user profile parameters' });
    }
}

import { getDB } from '../database.js';

export async function updatePlan(req, res) {
    const { planId } = req.body;
    if (!planId) {
        return res.status(400).json({ error: 'Plan ID is required' });
    }

    const validPlans = ['free', 'pro', 'enterprise'];
    if (!validPlans.includes(planId)) {
        return res.status(400).json({ error: 'Invalid Plan ID specified' });
    }

    try {
        const userId = req.user.id;
        const db = await getDB();
        
        // Update user plan and reset their scan counts if they upgrade
        await db.run(
            'UPDATE users SET plan_id = ?, scans_this_month = 0 WHERE id = ?',
            [planId, userId]
        );

        // Fetch fresh user details
        const user = await db.get('SELECT id, username, email, role, plan_id, wallet_address FROM users WHERE id = ?', [userId]);

        res.json({
            message: `Plan successfully updated to ${planId}`,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role,
                plan_id: user.plan_id,
                wallet_address: user.wallet_address
            }
        });
    } catch (err) {
        console.error('Update Plan Error:', err);
        res.status(500).json({ error: 'Failed to update plan status' });
    }
}
