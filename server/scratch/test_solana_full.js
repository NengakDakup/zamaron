import axios from 'axios';

const WALLET = '8NQ32SyFKD1d5kenq4oM8Da6C6J9TQSMW1uAgFRveEQr';
const SOLANA_RPC = 'https://api.mainnet-beta.solana.com';
const HEADERS = { 'Content-Type': 'application/json' };

let solanaTokenCache = null;

async function loadSolanaTokenCache() {
    if (solanaTokenCache) return solanaTokenCache;
    try {
        console.log('Loading Solana token registry cache...');
        const res = await axios.get('https://cdn.jsdelivr.net/gh/solana-labs/token-list@main/src/tokens/solana.tokenlist.json');
        const data = typeof res.data === 'string' ? JSON.parse(res.data) : res.data;
        if (Array.isArray(data.tokens)) {
            solanaTokenCache = data.tokens;
            console.log(`Successfully cached ${solanaTokenCache.length} token profiles.`);
        }
    } catch (e) {
        console.error('Failed to load Solana token registry:', e.message);
        solanaTokenCache = [];
    }
    return solanaTokenCache;
}

async function run() {
    try {
        const registry = await loadSolanaTokenCache();

        console.log(`Querying token accounts for: ${WALLET}`);
        const legacyRes = await axios.post(SOLANA_RPC, {
            jsonrpc: '2.0',
            id: 2,
            method: 'getTokenAccountsByOwner',
            params: [
                WALLET,
                { programId: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA' },
                { encoding: 'jsonParsed' }
            ]
        }, { headers: HEADERS });

        const parsedTokens = [];
        const activeMints = [];

        const processTokenAccounts = (accounts, label) => {
            if (!Array.isArray(accounts)) {
                console.log(`${label}: No accounts array found.`);
                return;
            }
            console.log(`${label}: Found ${accounts.length} accounts.`);
            accounts.forEach(acc => {
                const info = acc.account?.data?.parsed?.info;
                const tokenAmount = info?.tokenAmount;
                const balance = tokenAmount?.uiAmount || 0;
                
                if (balance > 0) {
                    const mintAddress = info?.mint || 'Unknown';
                    const decimals = tokenAmount?.decimals || 0;

                    // Match in local registry first
                    const match = registry.find(t => t.address === mintAddress);
                    if (match) {
                        parsedTokens.push({
                            symbol: match.symbol,
                            name: match.name,
                            balance: balance.toFixed(decimals > 4 ? 4 : decimals),
                            contract: mintAddress
                        });
                    } else {
                        if (mintAddress !== 'Unknown' && !activeMints.includes(mintAddress)) {
                            activeMints.push(mintAddress);
                        }
                        parsedTokens.push({
                            symbol: mintAddress.substring(0, 4).toUpperCase(),
                            name: 'SPL Token',
                            balance: balance.toFixed(decimals > 4 ? 4 : decimals),
                            contract: mintAddress
                        });
                    }
                }
            });
        };

        if (legacyRes.data?.result?.value) {
            processTokenAccounts(legacyRes.data.result.value, 'Legacy Token Accounts');
        }

        console.log(`Found ${parsedTokens.length} active balance tokens.`);
        console.log(`Mints needing dynamic lookup:`, activeMints.length);

        if (activeMints.length > 0) {
            const queryMints = activeMints.slice(0, 5);
            console.log(`Querying DexScreener for unknown mints:`, queryMints);
            const metaPromises = queryMints.map(mint => 
                axios.get(`https://api.dexscreener.com/latest/dex/tokens/${mint}`)
                    .then(res => {
                        const pair = res.data?.pairs?.[0];
                        if (pair) {
                            const isBase = pair.baseToken?.address === mint;
                            const matchedToken = isBase ? pair.baseToken : pair.quoteToken;
                            if (matchedToken && matchedToken.address === mint) {
                                console.log(`DexScreener match for ${mint}: Name: ${matchedToken.name}, Symbol: ${matchedToken.symbol}`);
                                return {
                                    mint,
                                    name: matchedToken.name,
                                    symbol: matchedToken.symbol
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
                        }
                    });
                }
            });
        }

        // Print resolved samples that used to be "SPL Token"
        console.log(`\nSample resolved tokens:`, JSON.stringify(parsedTokens.slice(0, 10), null, 2));

    } catch (e) {
        console.error('Fatal Exception:', e.message);
    }
}

run();
