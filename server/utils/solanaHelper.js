import axios from 'axios';

// Official mainnet validator node (supports programId index filtering)
const SOLANA_RPC = 'https://api.mainnet-beta.solana.com';

const HEADERS = {
    'Content-Type': 'application/json'
};

let solanaTokenCache = null;

// Load the 13k+ token registry list in-memory once to resolve popular tokens instantly
async function loadSolanaTokenCache() {
    if (solanaTokenCache) return solanaTokenCache;
    try {
        console.log('[Solana Helper] Loading Solana token registry cache...');
        const res = await axios.get('https://cdn.jsdelivr.net/gh/solana-labs/token-list@main/src/tokens/solana.tokenlist.json');
        const data = typeof res.data === 'string' ? JSON.parse(res.data) : res.data;
        if (Array.isArray(data.tokens)) {
            solanaTokenCache = data.tokens;
            console.log(`[Solana Helper] Cached ${solanaTokenCache.length} token metadata profiles.`);
        }
    } catch (e) {
        console.error('[Solana Helper] Failed to load Solana token registry:', e.message);
        solanaTokenCache = []; // Fallback to empty to prevent infinite retries
    }
    return solanaTokenCache;
}

export async function fetchSolanaTx(signature) {
    try {
        console.log(`[Solana RPC] Querying getTransaction from: ${SOLANA_RPC}`);
        const response = await axios.post(SOLANA_RPC, {
            jsonrpc: '2.0',
            id: 1,
            method: 'getTransaction',
            params: [
                signature,
                { encoding: 'jsonParsed', maxSupportedTransactionVersion: 0 }
            ]
        }, { headers: HEADERS });

        if (response.data?.error) {
            throw new Error(`Solana RPC error: ${response.data.error.message}`);
        }

        const tx = response.data?.result;
        if (!tx) {
            throw new Error('Transaction signature not found on Solana Mainnet.');
        }

        // Decompile transaction parameters
        const blockNumber = tx.slot ? tx.slot.toLocaleString() : 'Unknown';
        const feeLamports = tx.meta?.fee || 0;
        const feeSol = (feeLamports / 1e9).toFixed(6);
        const hasErr = tx.meta?.err !== null;

        const signers = tx.transaction?.message?.accountKeys || [];
        const senderAccount = signers.find(k => k.signer)?.pubkey || 'Unknown';
        const receiverAccount = signers.find(k => !k.signer)?.pubkey || 'Unknown';

        const instructions = tx.transaction?.message?.instructions || [];
        let txType = 'Instruction Execution';
        let txSummary = 'Solana program instruction execution trace verified.';
        const trace = [];

        trace.push({ step: '1. User signs Solana transaction payload.', status: 'info' });

        if (instructions.length > 0) {
            const firstInst = instructions[0];
            const programId = firstInst.programId || '';

            if (programId === '11111111111111111111111111111111') {
                txType = 'System Program Call';
                const parsed = firstInst.parsed;
                if (parsed && parsed.type === 'transfer' && parsed.info && parsed.info.lamports !== undefined) {
                    txType = 'SOL Transfer';
                    const amountSol = (parsed.info.lamports / 1e9).toFixed(4);
                    txSummary = `VERIFIED SOL transfer: ${amountSol} SOL transferred to ${parsed.info.destination}.`;
                    trace.push({ step: `2. Executed SystemProgram.transfer() of ${amountSol} SOL.`, status: 'info' });
                } else {
                    txSummary = 'Executed Solana System Program instruction.';
                    trace.push({ step: '2. SystemProgram instruction triggered.', status: 'info' });
                }
            } else if (programId === 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA' || programId === 'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb') {
                txType = 'SPL Token Call';
                const parsed = firstInst.parsed;
                if (parsed && parsed.type === 'transfer') {
                    txSummary = `SPL Token Transfer instruction to: ${parsed.info.destination}.`;
                    trace.push({ step: `2. TokenProgram.transfer() invoked.`, status: 'info' });
                } else if (parsed && parsed.type === 'approve') {
                    txType = 'Token Delegation';
                    txSummary = `SPL Token Delegation: approved spender limits to ${parsed.info.delegate}.`;
                    trace.push({ step: `2. TokenProgram.approve() delegation enabled.`, status: 'warning' });
                } else {
                    txSummary = 'Executed Solana Token Program instruction.';
                    trace.push({ step: '2. TokenProgram instruction triggered.', status: 'info' });
                }
            } else {
                txType = 'Custom Program Instruction';
                txSummary = `Interacted with custom program address: ${programId}.`;
                trace.push({ step: `2. Invoked program instruction on ID: ${programId}`, status: 'info' });
            }
        }

        trace.push({
            step: `3. Block status: ${hasErr ? 'Transaction Execution Failed' : 'Transaction Completed Successfully'}`,
            status: hasErr ? 'error' : 'info'
        });

        return {
            hash: signature,
            status: hasErr ? 'Failed' : 'Clean',
            type: txType,
            from: senderAccount.substring(0, 6) + '...' + senderAccount.substring(senderAccount.length - 6),
            to: receiverAccount.substring(0, 6) + '...' + receiverAccount.substring(receiverAccount.length - 6),
            value: `${feeSol} SOL fee paid`,
            gasUsed: 'N/A (Solana fee Model)',
            blockNumber,
            summary: txSummary,
            trace
        };
    } catch (err) {
        console.error(`[Solana Helper Exception]`, err.message);
        throw new Error(`Solana trace query failed: ${err.message}`);
    }
}

export async function scanSolanaToken(address) {
    const url = `https://api.gopluslabs.io/api/v1/solana/token_security?contract_addresses=${address}`;
    try {
        console.log(`[Solana Token Scan] Querying GoPlus for: ${address}`);
        const response = await axios.get(url);
        if (response.data && response.data.code === 1 && response.data.result) {
            const data = Object.values(response.data.result)[0];
            if (data) {
                let score = 100;
                const warnings = [];

                // Parse freezable authority check
                const isFreezable = data.freezable?.status === '1' || data.freezable === 1;
                if (isFreezable) {
                    score -= 40;
                    warnings.push("Freeze authority exists: Creator can freeze token holder accounts.");
                }

                // Parse mintable authority check
                const isMintable = data.mintable?.status === '1' || data.mintable === 1;
                if (isMintable) {
                    score -= 30;
                    warnings.push("Mint authority exists: Creator can generate additional supply.");
                }

                // Parse metadata mutable authority check
                const isMutable = data.metadata_mutable?.status === '1' || data.metadata_mutable === 1;
                if (isMutable) {
                    score -= 15;
                    warnings.push("Mutable metadata: Creator retains authority to modify token name, symbol, or URI.");
                }

                // Parse holder distribution
                const holders = parseInt(data.holder_count || '0');
                if (holders > 0 && holders < 100) {
                    score -= 15;
                    warnings.push(`Low token distribution: only ${holders} holders found.`);
                }

                score = Math.max(0, Math.min(100, score));
                const status = score < 50 ? 'Honeypot' : score < 80 ? 'Warning' : 'Safe';

                // Safely extract name, symbol, and creator addresses
                const tokenName = data.metadata?.name || data.token_name || data.name || `Token_${address.substring(0, 4).toUpperCase()}`;
                const tokenSymbol = data.metadata?.symbol || data.token_symbol || data.symbol || address.substring(0, 3).toUpperCase();
                const creatorAddr = data.creators?.[0]?.address || data.creator || 'Unknown';

                return {
                    name: tokenName,
                    symbol: tokenSymbol,
                    score,
                    status,
                    creator: creatorAddr,
                    buyTax: '0%',
                    sellTax: '0%',
                    honeypot: isFreezable ? 'Yes (Freezable)' : 'No',
                    liquidityLocked: data.lp_holders?.length > 0 ? 'Locked' : 'No Lock Detected',
                    renounced: isMintable ? 'No' : 'Yes',
                    warnings
                };
            }
        }
    } catch (err) {
        console.error(`[Solana Token Scan Exception]`, err.message);
        throw new Error(`Solana token security check failed: ${err.message}`);
    }
    throw new Error('No token analysis metrics found for the specified Solana address.');
}

export async function fetchSolanaWalletBalances(address, nativePrice) {
    try {
        // Ensure static metadata registry cache is loaded
        const registry = await loadSolanaTokenCache();

        console.log(`[Solana Wallet Balance] Dispatching concurrent requests for: ${address}`);

        // Querying concurrently using Promise.all
        const nativeReq = axios.post(SOLANA_RPC, {
            jsonrpc: '2.0',
            id: 1,
            method: 'getBalance',
            params: [address]
        }, { headers: HEADERS }).catch(err => {
            console.error('[Solana RPC Error] Native balance request failed:', err.message);
            return null;
        });

        const legacyReq = axios.post(SOLANA_RPC, {
            jsonrpc: '2.0',
            id: 2,
            method: 'getTokenAccountsByOwner',
            params: [
                address,
                { programId: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA' }, // Correct Legacy Token ID
                { encoding: 'jsonParsed' }
            ]
        }, { headers: HEADERS }).catch(err => {
            console.error('[Solana RPC Error] Legacy Token request failed:', err.message);
            return null;
        });

        const token2022Req = axios.post(SOLANA_RPC, {
            jsonrpc: '2.0',
            id: 3,
            method: 'getTokenAccountsByOwner',
            params: [
                address,
                { programId: 'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb' }, // Correct Token-2022 ID
                { encoding: 'jsonParsed' }
            ]
        }, { headers: HEADERS }).catch(err => {
            console.error('[Solana RPC Error] Token-2022 request failed:', err.message);
            return null;
        });

        const [nativeRes, legacyRes, token2022Res] = await Promise.all([nativeReq, legacyReq, token2022Req]);

        // Parse SOL balance
        if (!nativeRes || nativeRes.data?.error) {
            const errorMsg = nativeRes?.data?.error?.message || 'Native connection timeout';
            console.error('[Solana RPC Error] Native parsing:', errorMsg);
            throw new Error(`Solana native balance lookup failed: ${errorMsg}`);
        }
        const lamports = nativeRes.data?.result?.value || 0;
        const nativeVal = (lamports / 1e9).toFixed(4);
        const nativeUsdValue = (parseFloat(nativeVal) * nativePrice).toFixed(2);

        const parsedTokens = [];
        const activeMints = [];

        // Helper to parse account lists and match against offline registry cache
        const processTokenAccounts = (accounts) => {
            if (!Array.isArray(accounts)) return;
            accounts.forEach(acc => {
                const info = acc.account?.data?.parsed?.info;
                const tokenAmount = info?.tokenAmount;
                const balance = tokenAmount?.uiAmount || 0;

                if (balance > 0) {
                    const mintAddress = info?.mint || 'Unknown';
                    const decimals = tokenAmount?.decimals || 0;
                    const formattedBalance = balance.toFixed(decimals > 4 ? 4 : decimals);

                    if (parseFloat(formattedBalance) > 0) {
                        // Match registry cache first
                        const registryMatch = registry.find(t => t.address === mintAddress);

                        if (registryMatch) {
                            const usdPrice = mintAddress === 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v' ? 1.00 : // USDC
                                mintAddress === 'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB' ? 1.00 : // USDT
                                    mintAddress === 'So11111111111111111111111111111111111111112' ? nativePrice : 0.00;
                            const usdValue = (parseFloat(formattedBalance) * usdPrice).toFixed(2);

                            parsedTokens.push({
                                symbol: registryMatch.symbol,
                                name: registryMatch.name,
                                balance: formattedBalance,
                                usdValue,
                                contract: mintAddress
                            });
                        } else {
                            // Queue for dynamic fallback lookup
                            if (mintAddress !== 'Unknown' && !activeMints.includes(mintAddress)) {
                                activeMints.push(mintAddress);
                            }
                            parsedTokens.push({
                                symbol: mintAddress.substring(0, 4).toUpperCase(), // Default fallback symbol
                                name: 'SPL Token', // Default fallback name
                                balance: formattedBalance,
                                usdValue: '0.00',
                                contract: mintAddress
                            });
                        }
                    }
                }
            });
        };

        // Process legacy token program
        if (legacyRes && !legacyRes.data?.error && legacyRes.data?.result?.value) {
            processTokenAccounts(legacyRes.data.result.value);
        }

        // Process Token-2022 program
        if (token2022Res && !token2022Res.data?.error && token2022Res.data?.result?.value) {
            processTokenAccounts(token2022Res.data.result.value);
        }

        // Dynamically resolve remaining unknown active tokens via DexScreener (capped to top 8)
        if (activeMints.length > 0) {
            try {
                const queryMints = activeMints.slice(0, 8);
                console.log(`[Solana Wallet Balance] Querying DexScreener metadata for mints:`, queryMints);

                const metaPromises = queryMints.map(mint =>
                    axios.get(`https://api.dexscreener.com/latest/dex/tokens/${mint}`)
                        .then(res => {
                            const pair = res.data?.pairs?.[0];
                            if (pair) {
                                const isBase = pair.baseToken?.address === mint;
                                const matchedToken = isBase ? pair.baseToken : pair.quoteToken;
                                if (matchedToken && matchedToken.address === mint) {
                                    return {
                                        mint,
                                        name: matchedToken.name,
                                        symbol: matchedToken.symbol,
                                        priceUsd: parseFloat(pair.priceUsd || '0')
                                    };
                                }
                            }
                            return null;
                        })
                        .catch(() => null)
                );

                const metaResults = await Promise.all(metaPromises);
                metaResults.forEach(res => {
                    if (res) {
                        parsedTokens.forEach(tok => {
                            if (tok.contract === res.mint) {
                                tok.name = res.name || tok.name;
                                tok.symbol = res.symbol || tok.symbol;
                                if (res.priceUsd > 0) {
                                    tok.usdValue = (parseFloat(tok.balance) * res.priceUsd).toFixed(2);
                                }
                            }
                        });
                    }
                });
            } catch (err) {
                console.warn('[Solana Wallet Balance] DexScreener resolution warning:', err.message);
            }
        }

        return {
            nativeSymbol: 'SOL',
            nativeBalance: nativeVal,
            nativeUsdValue,
            tokens: parsedTokens
        };
    } catch (err) {
        console.error(`[Solana Wallet Exception]`, err.message);
        throw new Error(`Solana wallet balance lookup failed: ${err.message}`);
    }
}
