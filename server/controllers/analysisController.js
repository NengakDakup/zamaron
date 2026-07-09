import { analyzeTokenAddress, analyzeTxHash, getWalletBalances } from '../services/analysisService.js';
import { getDB } from '../database.js';

async function incrementUserScans(userId) {
    try {
        const db = await getDB();
        await db.run('UPDATE users SET scans_this_month = scans_this_month + 1 WHERE id = ?', [userId]);
    } catch (e) {
        console.error('[Database Error] Failed to increment user scans:', e.message);
    }
}

async function getUserUsage(userId) {
    if (!userId) return null;
    try {
        const db = await getDB();
        const user = await db.get('SELECT plan_id, scans_this_month FROM users WHERE id = ?', [userId]);
        if (user) {
            return {
                planId: user.plan_id,
                scansThisMonth: user.scans_this_month
            };
        }
    } catch (e) {
        console.error('[Database Error] Failed to get user usage:', e.message);
    }
    return null;
}

export async function scanToken(req, res) {
    const { address, chainId } = req.body;
    if (!address) {
        return res.status(400).json({ error: 'Token contract address is required' });
    }

    try {
        const report = await analyzeTokenAddress(address, chainId);
        
        if (req.user && req.user.role !== 'Admin') {
            await incrementUserScans(req.user.id);
        }
        const usage = await getUserUsage(req.user?.id);

        res.json({
            ...report,
            usage
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message || 'Failed to complete token security scan' });
    }
}

export async function scanTransaction(req, res) {
    const { hash, chainId } = req.body;
    if (!hash) {
        return res.status(400).json({ error: 'Transaction hash is required' });
    }

    try {
        const report = await analyzeTxHash(hash, chainId);
        
        if (req.user && req.user.role !== 'Admin') {
            await incrementUserScans(req.user.id);
        }
        const usage = await getUserUsage(req.user?.id);

        res.json({
            ...report,
            usage
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message || 'Failed to complete transaction trace analysis' });
    }
}

export async function scanWallet(req, res) {
    const { address, chainId } = req.body;
    if (!address) {
        return res.status(400).json({ error: 'Wallet address is required' });
    }

    try {
        const balances = await getWalletBalances(address, chainId);
        
        if (req.user && req.user.role !== 'Admin') {
            await incrementUserScans(req.user.id);
        }
        const usage = await getUserUsage(req.user?.id);

        res.json({
            ...balances,
            usage
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message || 'Failed to retrieve wallet portfolio assets' });
    }
}
