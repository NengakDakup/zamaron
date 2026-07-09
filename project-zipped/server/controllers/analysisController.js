import { analyzeTokenAddress, analyzeTxHash } from '../services/analysisService.js';

export async function scanToken(req, res) {
    const { address, chainId } = req.body;
    if (!address) {
        return res.status(400).json({ error: 'Token contract address is required' });
    }

    try {
        const report = await analyzeTokenAddress(address, chainId);
        res.json(report);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message || 'Failed to complete token security scan' });
    }
}

export async function scanTransaction(req, res) {
    const { hash } = req.body;
    if (!hash) {
        return res.status(400).json({ error: 'Transaction hash is required' });
    }

    try {
        const report = await analyzeTxHash(hash);
        res.json(report);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message || 'Failed to complete transaction trace analysis' });
    }
}
