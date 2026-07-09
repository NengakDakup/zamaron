import { PRESET_TOKENS, PRESET_TXS } from '../utils/presets.js';
import { fetchEvmTx, scanEvmToken, fetchEvmWalletBalances } from '../utils/evmHelper.js';
import { fetchSolanaTx, scanSolanaToken, fetchSolanaWalletBalances } from '../utils/solanaHelper.js';
import { fetchTronTx, fetchTronWalletBalances } from '../utils/tronHelper.js';

export async function analyzeTokenAddress(address, chainId = '1') {
    // Solana and Tron addresses are base58 case-sensitive, EVM are case-insensitive
    const cleaned = (chainId === 'solana' || chainId === 'tron') ? address.trim() : address.toLowerCase().trim();
    
    // Check preset mocks
    const presetKey = `${chainId}:${cleaned}`;
    if (PRESET_TOKENS[presetKey]) {
        return PRESET_TOKENS[presetKey];
    }
    if (PRESET_TOKENS[cleaned]) {
        return PRESET_TOKENS[cleaned];
    }

    if (chainId === 'solana') {
        return await scanSolanaToken(cleaned);
    }

    // Default EVM / Tron Token Scan
    return await scanEvmToken(cleaned, chainId);
}

export async function analyzeTxHash(hash, chainId = '1') {
    // Solana and Tron hashes are case-sensitive, EVM are case-insensitive
    const cleaned = (chainId === 'solana' || chainId === 'tron') ? hash.trim() : hash.trim();
    
    // Check presets first
    const presetKey = `${chainId}:${cleaned}`;
    if (PRESET_TXS[presetKey]) {
        console.log(`[TX SCAN] Preset matched for Key: ${presetKey}`);
        return PRESET_TXS[presetKey];
    }
    if (PRESET_TXS[cleaned.toLowerCase()]) {
        console.log(`[TX SCAN] Legacy Preset matched for Hash: ${cleaned}`);
        return PRESET_TXS[cleaned.toLowerCase()];
    }

    console.log(`[TX SCAN] Routing live RPC query. Hash: ${cleaned}, ChainID: ${chainId}`);

    if (chainId === 'solana') {
        return await fetchSolanaTx(cleaned);
    }

    if (chainId === 'tron') {
        return await fetchTronTx(cleaned);
    }

    // Default: EVM Network
    return await fetchEvmTx(cleaned, chainId);
}

import axios from 'axios';

let nativePricesCache = {
    ETH: 3450.00,
    BNB: 585.00,
    POL: 0.55,
    SOL: 145.00,
    TRX: 0.125
};
let lastPricesFetch = 0;

// Fetch native coin prices from CoinGecko with a 5-minute cache timeout to prevent rate limits
async function getNativePrices() {
    const now = Date.now();
    if (now - lastPricesFetch < 300000) {
        return nativePricesCache;
    }

    try {
        console.log('[Price Fetcher] Querying native coin prices from CoinGecko...');
        const res = await axios.get('https://api.coingecko.com/api/v3/simple/price?ids=ethereum,binancecoin,matic-network,solana,tron&vs_currencies=usd', {
            headers: { 'User-Agent': 'Mozilla/5.0' },
            timeout: 5000
        });
        
        if (res.data) {
            if (res.data.ethereum?.usd) nativePricesCache.ETH = res.data.ethereum.usd;
            if (res.data.binancecoin?.usd) nativePricesCache.BNB = res.data.binancecoin.usd;
            if (res.data.solana?.usd) nativePricesCache.SOL = res.data.solana.usd;
            if (res.data.tron?.usd) nativePricesCache.TRX = res.data.tron.usd;
            if (res.data['matic-network']?.usd) nativePricesCache.POL = res.data['matic-network'].usd;
            
            lastPricesFetch = now;
            console.log('[Price Fetcher] Updated native coin prices:', nativePricesCache);
        }
    } catch (e) {
        console.warn('[Price Fetcher] Failed to query dynamic native prices, using defaults:', e.message);
    }
    return nativePricesCache;
}

export async function getWalletBalances(address, chainId = '1') {
    const cleaned = address.trim();
    console.log(`[WALLET SCAN] Routing wallet query. Address: ${cleaned}, ChainID: ${chainId}`);

    const prices = await getNativePrices();

    if (chainId === 'solana') {
        return await fetchSolanaWalletBalances(cleaned, prices.SOL);
    }

    if (chainId === 'tron') {
        return await fetchTronWalletBalances(cleaned, prices.TRX);
    }

    // EVM Chains
    const nativePrice = chainId === '56' ? prices.BNB : chainId === '137' ? prices.POL : prices.ETH;
    return await fetchEvmWalletBalances(cleaned, chainId, nativePrice);
}
