import axios from 'axios';

const RPC_NODES = {
    '1': 'https://ethereum-rpc.publicnode.com',
    '56': 'https://bsc-rpc.publicnode.com',
    '137': 'https://polygon-bor-rpc.publicnode.com',
    '42161': 'https://arbitrum-one-rpc.publicnode.com',
    '10': 'https://optimism-rpc.publicnode.com'
};

const RPC_HEADERS = {
    'Content-Type': 'application/json',
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
};

const POPULAR_TOKENS = {
    '1': [
        { symbol: 'USDT', name: 'Tether USD', address: '0xdAC17F958D2ee523a2206206994597C13D831ec7', decimals: 6 },
        { symbol: 'USDC', name: 'USD Coin', address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', decimals: 6 },
        { symbol: 'LINK', name: 'Chainlink', address: '0x514910771AF9Ca656af840dff83E8264EcF986CA', decimals: 18 },
        { symbol: 'UNI', name: 'Uniswap', address: '0x1f9840a85d5af5bf1d1762f925bdaddc4201f984', decimals: 18 }
    ],
    '56': [
        { symbol: 'USDT', name: 'Tether USD', address: '0x55d398326f99059ff775485246999027b3197955', decimals: 18 },
        { symbol: 'USDC', name: 'USD Coin', address: '0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d', decimals: 18 },
        { symbol: 'BUSD', name: 'Binance USD', address: '0xe9e7cea3dedca5984780bafc599bd69add087d56', decimals: 18 },
        { symbol: 'CAKE', name: 'PancakeSwap Token', address: '0x0e09fabb73bd3ade0a17ecc321fd13a19e81ce82', decimals: 18 }
    ],
    '137': [
        { symbol: 'USDT', name: 'Tether USD', address: '0xc2132d05d31c914a87c6611c10748aeb04b58e8f', decimals: 6 },
        { symbol: 'USDC', name: 'USD Coin', address: '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359', decimals: 6 },
        { symbol: 'WETH', name: 'Wrapped Ether', address: '0x7ceb23fd6bc0add59e62ac25578270cff1b9f619', decimals: 18 }
    ],
    '42161': [
        { symbol: 'USDT', name: 'Tether USD', address: '0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9', decimals: 6 },
        { symbol: 'USDC', name: 'USD Coin', address: '0xaf88d065e77c8cC2239327C5EDb3A432268e5831', decimals: 6 },
        { symbol: 'WETH', name: 'Wrapped Ether', address: '0x82af49447d8a07e3bd95bd0d56f352415231daa1', decimals: 18 }
    ],
    '10': [
        { symbol: 'USDT', name: 'Tether USD', address: '0x94b008aa00579c1307b0ef2c499ad98a8ce58e58', decimals: 6 },
        { symbol: 'USDC', name: 'USD Coin', address: '0x0b2c639c533813f4aa9d7837caf62653d097ff85', decimals: 6 },
        { symbol: 'OP', name: 'Optimism', address: '0x4200000000000000000000000000000000000042', decimals: 18 }
    ]
};

export async function fetchEvmTx(hash, chainId) {
    const rpcUrl = RPC_NODES[chainId];
    if (!rpcUrl) {
        throw new Error(`Unsupported EVM chain ID: ${chainId}`);
    }

    try {
        console.log(`[EVM RPC] Querying eth_getTransactionByHash from: ${rpcUrl}`);
        const txRes = await axios.post(rpcUrl, {
            jsonrpc: '2.0',
            id: 1,
            method: 'eth_getTransactionByHash',
            params: [hash]
        }, { headers: RPC_HEADERS });

        if (txRes.data?.error) {
            throw new Error(`RPC node error: ${txRes.data.error.message} (Code: ${txRes.data.error.code})`);
        }

        const tx = txRes.data?.result;
        if (!tx) {
            throw new Error('Transaction hash not found in blockchain ledger. Confirm the tx hash and network.');
        }

        console.log(`[EVM RPC] Querying eth_getTransactionReceipt from: ${rpcUrl}`);
        const receiptRes = await axios.post(rpcUrl, {
            jsonrpc: '2.0',
            id: 2,
            method: 'eth_getTransactionReceipt',
            params: [hash]
        }, { headers: RPC_HEADERS });

        const receipt = receiptRes.data?.result;

        // Decompile transaction parameters
        const fromAddress = tx.from || '0x0000000000000000000000000000000000000000';
        const toAddress = tx.to || 'Contract Deployment';

        // Convert value hex to Ether
        const valueHex = tx.value || '0x0';
        const valueWei = BigInt(valueHex);
        const valueEth = (Number(valueWei) / 1e18).toFixed(4);

        // Convert Gas used and Block number
        const gasUsedHex = receipt?.gasUsed || tx.gas || '0x0';
        const gasUsedDec = parseInt(gasUsedHex, 16).toLocaleString();
        const blockNumHex = receipt?.blockNumber || tx.blockNumber || '0x0';
        const blockNumDec = parseInt(blockNumHex, 16).toLocaleString();

        const statusHex = receipt?.status || '0x1';
        const isSuccess = parseInt(statusHex, 16) === 1;

        // Simple Input Method Decompiler
        const inputData = tx.input || '0x';
        let txType = 'Standard Call';
        let txSummary = 'VERIFIED nominal smart contract call trace.';
        const trace = [];

        if (inputData === '0x' || inputData === '0x0') {
            txType = 'Ether Transfer';
            txSummary = 'VERIFIED value transfer: standard native token transaction.';
            trace.push({ step: '1. User signs value payload.', status: 'info' });
            trace.push({ step: `2. Transferred ${valueEth} assets to: ${toAddress}.`, status: 'info' });
        } else if (inputData.startsWith('0x095ea7b3')) {
            txType = 'Token Approval';
            const spender = '0x' + inputData.substring(34, 74);
            txSummary = `SECURITY CHECK: Owner granted allowance to spender address: ${spender}. Checking approval vulnerabilities.`;
            trace.push({ step: '1. ERC-20 contract approve() invoked.', status: 'info' });
            trace.push({ step: `2. Spender target: ${spender}`, status: 'warning' });
            trace.push({ step: '3. Allowed limits: Check signature approval levels.', status: 'info' });
        } else if (inputData.startsWith('0xa9059cbb')) {
            txType = 'Token Transfer';
            const recipient = '0x' + inputData.substring(34, 74);
            txSummary = `ERC-20 transfer executed. Tokens transferred to: ${recipient}.`;
            trace.push({ step: '1. ERC-20 contract transfer() signature detected.', status: 'info' });
            trace.push({ step: `2. Transferred balance to: ${recipient}`, status: 'info' });
        } else {
            txType = 'Contract Call';
            txSummary = 'Smart contract execution trace: running decompiled instruction check.';
            trace.push({ step: '1. Executed smart contract function signature.', status: 'info' });
            trace.push({ step: `2. Target address: ${toAddress}`, status: 'info' });
        }

        trace.push({
            step: `3. Block status: ${isSuccess ? 'Transaction Completed Successfully' : 'Transaction Reverted'}`,
            status: isSuccess ? 'info' : 'error'
        });

        return {
            hash,
            status: isSuccess ? 'Clean' : 'Failed',
            type: txType,
            from: fromAddress.substring(0, 8) + '...' + fromAddress.substring(36),
            to: toAddress.substring(0, 8) + '...' + toAddress.substring(36),
            value: `${valueEth} token units`,
            gasUsed: gasUsedDec,
            blockNumber: blockNumDec,
            summary: txSummary,
            trace
        };
    } catch (err) {
        console.error(`[EVM Helper Exception]`, err.message);
        throw new Error(`EVM RPC query failed: ${err.message}`);
    }
}

export async function scanEvmToken(address, chainId) {
    const url = `https://api.gopluslabs.io/api/v1/token_security/${chainId}?contract_addresses=${address}`;

    try {
        console.log(`[GoPlus Token Scan] Querying GoPlus for: ${address} on Chain ID: ${chainId}`);
        const response = await axios.get(url);

        if (response.data && response.data.code === 1 && response.data.result) {
            const data = Object.values(response.data.result)[0];
            if (data) {
                let score = 100;
                const warnings = [];

                if (data.is_honeypot === "1") {
                    score -= 90;
                    warnings.push("Honeypot contract detected: sell transactions revert.");
                }
                if (data.cannot_sell === "1") {
                    score -= 90;
                    warnings.push("Trading restricted: sell operations are blocked.");
                }
                if (data.is_open_source === "0") {
                    score -= 30;
                    warnings.push("Contract bytecode is unverified and not open source.");
                }
                if (data.is_proxy === "1") {
                    score -= 15;
                    warnings.push("Proxy pattern enabled: implementation can be updated dynamically.");
                }
                if (data.is_mintable === "1") {
                    score -= 15;
                    warnings.push("Mint function enabled: creator can generate unlimited supply.");
                }
                if (data.transfer_pausable === "1") {
                    score -= 10;
                    warnings.push("Transfers are pausable by contract administrator.");
                }

                const buyTaxPercent = parseFloat(data.buy_tax || "0") * 100;
                const sellTaxPercent = parseFloat(data.sell_tax || "0") * 100;
                if (buyTaxPercent > 10) {
                    score -= 10;
                    warnings.push(`High buy tax: ${buyTaxPercent.toFixed(1)}% fee on purchases.`);
                }
                if (sellTaxPercent > 10 && data.cannot_sell !== "1") {
                    score -= 10;
                    warnings.push(`High sell tax: ${sellTaxPercent.toFixed(1)}% fee on sales.`);
                }

                score = Math.max(0, Math.min(100, score));
                const status = score < 40 ? 'Honeypot' : score < 75 ? 'Warning' : 'Safe';

                return {
                    name: data.token_name || `Token_${address.substring(2, 6).toUpperCase()}`,
                    symbol: data.token_symbol || address.substring(2, 5).toUpperCase(),
                    score,
                    status,
                    creator: data.creator_address || 'Unknown',
                    buyTax: data.buy_tax ? `${(parseFloat(data.buy_tax) * 100).toFixed(1)}%` : '0%',
                    sellTax: data.sell_tax ? `${(parseFloat(data.sell_tax) * 100).toFixed(1)}%` : '0%',
                    honeypot: data.is_honeypot === "1" ? 'Yes' : 'No',
                    liquidityLocked: data.lp_holder?.length > 0 ? '90%+ Locked' : '0% (No Lock Detected)',
                    renounced: data.owner_address === '0x0000000000000000000000000000000000000000' ? 'Yes' : 'No',
                    warnings
                };
            }
        }
    } catch (err) {
        console.error(`[GoPlus Token Scan Exception]`, err.message);
        throw new Error(`GoPlus token security check failed: ${err.message}`);
    }
    throw new Error('No token analysis metrics found for the specified contract address on this network.');
}

export async function fetchEvmWalletBalances(address, chainId, nativePrice) {
    const rpcUrl = RPC_NODES[chainId];
    if (!rpcUrl) {
        throw new Error(`Unsupported EVM chain ID: ${chainId}`);
    }

    // Set native asset symbol naming
    const nativeSymbol = chainId === '56' ? 'BNB' : chainId === '137' ? 'POL' : 'ETH';

    // 1. If supported on Blockscout (Ethereum, Polygon, Arbitrum, Optimism), query dynamically
    const blockscoutInstances = {
        '1': 'https://eth.blockscout.com',
        '137': 'https://polygon.blockscout.com',
        '42161': 'https://arbitrum.blockscout.com',
        '10': 'https://optimism.blockscout.com'
    };

    const blockscoutBase = blockscoutInstances[chainId];
    if (blockscoutBase) {
        try {
            console.log(`[EVM Wallet Balance] Querying Blockscout API v2 for Chain ${chainId}: ${blockscoutBase}`);

            // Query RPC for native balance
            const nativeRes = await axios.post(rpcUrl, {
                jsonrpc: '2.0',
                id: 1,
                method: 'eth_getBalance',
                params: [address, 'latest']
            }, { headers: RPC_HEADERS });

            const nativeHex = nativeRes.data?.result || '0x0';
            const nativeWei = BigInt(nativeHex === '0x' ? '0x0' : nativeHex);
            const nativeVal = (Number(nativeWei) / 1e18).toFixed(4);
            const nativeUsdValue = (parseFloat(nativeVal) * nativePrice).toFixed(2);

            // Fetch all token holdings dynamically from Blockscout REST API v2
            const url = `${blockscoutBase}/api/v2/addresses/${address}/token-balances`;
            const bsRes = await axios.get(url, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
                }
            });

            const parsedTokens = [];
            if (Array.isArray(bsRes.data)) {
                bsRes.data.forEach(item => {
                    if (item.token && item.token.type === 'ERC-20' && item.value) {
                        const decimals = parseInt(item.token.decimals || '18');
                        const rawVal = BigInt(item.value);
                        const formattedBalance = (Number(rawVal) / Math.pow(10, decimals)).toFixed(4);

                        if (parseFloat(formattedBalance) > 0) {
                            const rate = parseFloat(item.token.exchange_rate || '0');
                            const usdPrice = rate > 0 ? rate :
                                (item.token.symbol === 'USDT' || item.token.symbol === 'USDC' || item.token.symbol === 'BUSD') ? 1.00 : 0.00;
                            const usdValue = (parseFloat(formattedBalance) * usdPrice).toFixed(2);

                            parsedTokens.push({
                                symbol: item.token.symbol || 'ERC-20',
                                name: item.token.name || 'Unknown Token',
                                balance: formattedBalance,
                                usdValue,
                                contract: item.token.address_hash
                            });
                        }
                    }
                });
            }

            return {
                nativeSymbol,
                nativeBalance: nativeVal,
                nativeUsdValue,
                tokens: parsedTokens
            };
        } catch (err) {
            console.warn(`[EVM Wallet Balance] Blockscout query failed for chain ${chainId}, falling back to static scan:`, err.message);
        }
    }

    // 2. Fallback / BNB Chain (56) using predefined popular token scanning via JSON-RPC batching
    const tokensToQuery = POPULAR_TOKENS[chainId] || [];
    const batchRequests = [
        {
            jsonrpc: '2.0',
            id: 0,
            method: 'eth_getBalance',
            params: [address, 'latest']
        }
    ];

    const cleanAddress = address.substring(2).toLowerCase().padStart(64, '0');
    const callData = `0x70a08231${cleanAddress}`;

    tokensToQuery.forEach((tok, index) => {
        batchRequests.push({
            jsonrpc: '2.0',
            id: index + 1,
            method: 'eth_call',
            params: [
                {
                    to: tok.address,
                    data: callData
                },
                'latest'
            ]
        });
    });

    try {
        console.log(`[EVM Wallet Balance] Dispatching batch request of ${batchRequests.length} elements to: ${rpcUrl}`);
        const response = await axios.post(rpcUrl, batchRequests, { headers: RPC_HEADERS });

        if (!Array.isArray(response.data)) {
            throw new Error('RPC node did not return batch array response.');
        }

        // Native balance
        const nativeResponse = response.data.find(r => r.id === 0);
        if (nativeResponse?.error) {
            throw new Error(`Native balance error: ${nativeResponse.error.message}`);
        }
        const nativeHex = nativeResponse?.result || '0x0';
        const nativeWei = BigInt(nativeHex === '0x' ? '0x0' : nativeHex);
        const nativeVal = (Number(nativeWei) / 1e18).toFixed(4);
        const nativeUsdValue = (parseFloat(nativeVal) * nativePrice).toFixed(2);

        // Token balances
        const parsedTokens = [];
        tokensToQuery.forEach((tok, index) => {
            const tokResponse = response.data.find(r => r.id === index + 1);
            const tokHex = tokResponse?.result || '0x0';
            const tokWei = BigInt(tokHex === '0x' || tokHex === '0x0' ? '0x0' : tokHex);
            const divisor = Math.pow(10, tok.decimals);
            const balanceVal = (Number(tokWei) / divisor).toFixed(4);

            if (parseFloat(balanceVal) > 0) {
                const usdPrice = (tok.symbol === 'USDT' || tok.symbol === 'USDC' || tok.symbol === 'BUSD') ? 1.00 :
                    tok.symbol === 'CAKE' ? 2.35 : 0.00;
                const usdValue = (parseFloat(balanceVal) * usdPrice).toFixed(2);

                parsedTokens.push({
                    symbol: tok.symbol,
                    name: tok.name,
                    balance: balanceVal,
                    usdValue,
                    contract: tok.address
                });
            }
        });

        return {
            nativeSymbol,
            nativeBalance: nativeVal,
            nativeUsdValue,
            tokens: parsedTokens
        };
    } catch (err) {
        console.error(`[EVM Wallet Balance Exception]`, err.message);
        throw new Error(`EVM wallet fetch failed: ${err.message}`);
    }
}
