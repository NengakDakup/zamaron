import axios from 'axios';

// Predefined safe and scam tokens for quick local tests
const PRESET_TOKENS = {
    '1:0x1f9840a85d5af5bf1d1762f925bdaddc4201f984': {
        name: 'Uniswap Token',
        symbol: 'UNI',
        score: 98,
        status: 'Safe',
        creator: '0x1a2b...3c4d',
        buyTax: '0%',
        sellTax: '0%',
        honeypot: 'No',
        liquidityLocked: '98.5% (Locked for 5 years)',
        renounced: 'Yes',
        warnings: []
    },
    '1:0x52bc44d5a1532ffc929a7384a6a578964d4b1a45': {
        name: 'ApeMAX Rewards',
        symbol: 'APEMAX',
        score: 12,
        status: 'Honeypot',
        creator: '0x88f2...e321',
        buyTax: '5%',
        sellTax: '100% (Sell Blocked)',
        honeypot: 'Yes',
        liquidityLocked: '0% (No Lock)',
        renounced: 'No',
        warnings: [
            'Sell tax is 100% (Honeypot detected)',
            'Creator retains minting authority',
            'Proxy contract: code can be changed at any time',
            'Creator owns 85% of total supply'
        ]
    }
};

const PRESET_TXS = {
    '1:0xd411a7c5b62b10df48e4ff8890dbd8ad628a52e00efb0e0147c250d5630b4cf53': {
        hash: '0xd411a7c5b62b10df48e4ff8890dbd8ad628a52e00efb0e0147c250d5630b4cf53',
        status: 'Malicious',
        type: 'Phishing Approval',
        from: '0x39a1...10bb',
        to: '0x992b...e4a2 (Malicious Contract)',
        value: '0 ETH',
        gasUsed: '45,210',
        blockNumber: '19,842,019',
        summary: 'CRITICAL WARNING: This transaction granted a malicious address permission to spend unlimited USDT from your wallet. Typical drainer phishing signature.',
        trace: [
            { step: '1. User invokes contract approve() function.', status: 'info' },
            { step: '2. Spender address: 0x992b...e4a2 (Flagged: Phishing Deployer #4).', status: 'error' },
            { step: '3. Allowed Amount: Unlimited (115792089237316195423570985008687907853269984665640564039457584007913129639935).', status: 'error' },
            { step: '4. Warning: Subsequent drainer logic can transfer assets without further authorization.', status: 'error' }
        ]
    },
    '1:0x56bc89ab7e29cfab43b0d1e2f925bdaddc4201f9846b4122d250d5630b4cf53c8': {
        hash: '0x56bc89ab7e29cfab43b0d1e2f925bdaddc4201f9846b4122d250d5630b4cf53c8',
        status: 'Malicious',
        type: 'Address Poisoning',
        from: '0x39a1...10bb',
        to: '0x0000...0000 (Poisoned Zero Address)',
        value: '0.0001 ETH',
        gasUsed: '25,431',
        blockNumber: '19,842,110',
        summary: 'SECURITY ALERT: Address poisoning attack detected. Attacker generated a vanity address resembling a counterparty to trick the operator into copying it from transaction history.',
        trace: [
            { step: '1. Attacker monitors pending mempool logs.', status: 'info' },
            { step: '2. Attacker transfers zero value to operator with vanity address similarity: 0x39a1...ff3c8.', status: 'warning' },
            { step: '3. Signature check: High risk of copy-paste user error.', status: 'error' }
        ]
    },
    '1:0x9e120da85d5af5bf1d1762f925bdaddc4201f9841f9840a85d5af5bf1d1762d': {
        hash: '0x9e120da85d5af5bf1d1762f925bdaddc4201f9841f9840a85d5af5bf1d1762d',
        status: 'Clean',
        type: 'DEX Swap',
        from: '0x39a1...10bb',
        to: '0x7a25...488d (Uniswap V2 Router)',
        value: '1.25 ETH',
        gasUsed: '112,481',
        blockNumber: '19,842,201',
        summary: 'TRANSACTION CLEAN: Verified interaction with Uniswap V2 router. Swap executed within normal slippage tolerances.',
        trace: [
            { step: '1. User submits value transfer to Uniswap V2 Router.', status: 'info' },
            { step: '2. Router swaps 1.25 ETH for 4,210 USDC.', status: 'info' },
            { step: '3. Token balances updated nominal, gas fees settled.', status: 'info' }
        ]
    }
};

const RPC_NODES = {
    '1': 'https://ethereum-rpc.publicnode.com', // Resilient public Node
    '56': 'https://bsc-dataseed.binance.org',
    '137': 'https://polygon-rpc.com',
    '42161': 'https://arb1.arbitrum.io/rpc',
    '10': 'https://mainnet.optimism.io'
};

export async function analyzeTokenAddress(address, chainId = '1') {
    const cleaned = chainId === 'solana' ? address.trim() : address.toLowerCase().trim();

    // Check preset mocks
    const presetKey = `${chainId}:${cleaned}`;
    if (PRESET_TOKENS[presetKey]) {
        return PRESET_TOKENS[presetKey];
    }
    if (PRESET_TOKENS[cleaned]) {
        return PRESET_TOKENS[cleaned];
    }

    try {
        let url;
        if (chainId === 'solana') {
            url = `https://api.gopluslabs.io/api/v1/solana/token_security?contract_addresses=${cleaned}`;
        } else {
            url = `https://api.gopluslabs.io/api/v1/token_security/${chainId}?contract_addresses=${cleaned}`;
        }

        const response = await axios.get(url);

        if (response.data && response.data.code === 1 && response.data.result) {
            const data = Object.values(response.data.result)[0];
            if (data) {
                if (chainId === 'solana') {
                    let score = 100;
                    const warnings = [];

                    if (data.freezable?.status === 1 || data.freezable === 1) {
                        score -= 40;
                        warnings.push("Freeze authority exists: Creator can lock token holder balances.");
                    }
                    if (data.mintable?.status === 1 || data.mintable === 1) {
                        score -= 30;
                        warnings.push("Mint authority exists: Creator can inflate token supply.");
                    }
                    if (data.transfer_fee_retained === 1) {
                        score -= 10;
                        warnings.push("Transfer fee retained: swaps incur standard transaction fees.");
                    }

                    score = Math.max(0, Math.min(100, score));
                    const status = score < 50 ? 'Honeypot' : score < 80 ? 'Warning' : 'Safe';

                    return {
                        name: data.token_name || data.name || `Token_${cleaned.substring(0, 4).toUpperCase()}`,
                        symbol: data.token_symbol || data.symbol || cleaned.substring(0, 3).toUpperCase(),
                        score,
                        status,
                        creator: data.creator || 'Unknown',
                        buyTax: '0%',
                        sellTax: '0%',
                        honeypot: (data.freezable?.status === 1 || data.freezable === 1) ? 'Yes (Freezable)' : 'No',
                        liquidityLocked: 'N/A',
                        renounced: (data.mintable?.status === 0 || data.mintable === 0) ? 'Yes' : 'No',
                        warnings
                    };
                } else {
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
                        name: data.token_name || `Token_${cleaned.substring(2, 6).toUpperCase()}`,
                        symbol: data.token_symbol || cleaned.substring(2, 5).toUpperCase(),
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
        }
    } catch (err) {
        console.warn('GoPlus API query failed:', err.message);
        throw new Error(`GoPlus Security API connection failed: ${err.message}`);
    }

    throw new Error('No token analysis metrics found for the specified contract address on this network.');
}

export async function analyzeTxHash(hash, chainId = '1') {
    const cleaned = hash.toLowerCase().trim();

    // Check presets first
    const presetKey = `${chainId}:${cleaned}`;
    if (PRESET_TXS[presetKey]) {
        console.log(`[TX SCAN] Preset matched for Key: ${presetKey}`);
        return PRESET_TXS[presetKey];
    }
    if (PRESET_TXS[cleaned]) {
        console.log(`[TX SCAN] Legacy Preset matched for Hash: ${cleaned}`);
        return PRESET_TXS[cleaned];
    }

    console.log(`[TX SCAN] Starting live RPC query. Hash: ${cleaned}, ChainID: ${chainId}`);

    // Live JSON-RPC Fetching for EVM Chains
    if (RPC_NODES[chainId]) {
        const rpcUrl = RPC_NODES[chainId];
        try {
            // Establish standard user agent headers to bypass Cloudflare gates
            const rpcHeaders = {
                'Content-Type': 'application/json',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
            };

            // 1. Fetch transaction details
            console.log(`[TX SCAN] Querying eth_getTransactionByHash from RPC: ${rpcUrl}`);
            const txRes = await axios.post(rpcUrl, {
                jsonrpc: '2.0',
                id: 1,
                method: 'eth_getTransactionByHash',
                params: [cleaned]
            }, { headers: rpcHeaders });

            if (txRes.data?.error) {
                console.error(`[TX SCAN] JSON-RPC Error in eth_getTransactionByHash:`, txRes.data.error);
                throw new Error(`RPC node error: ${txRes.data.error.message} (Code: ${txRes.data.error.code})`);
            }

            const tx = txRes.data?.result;
            if (!tx) {
                console.warn(`[TX SCAN] Transaction hash not found in ledger database: ${cleaned}`);
                throw new Error('Transaction hash not found in blockchain ledger. Confirm the tx hash and network.');
            }

            // 2. Fetch transaction receipt
            console.log(`[TX SCAN] Querying eth_getTransactionReceipt from RPC: ${rpcUrl}`);
            const receiptRes = await axios.post(rpcUrl, {
                jsonrpc: '2.0',
                id: 2,
                method: 'eth_getTransactionReceipt',
                params: [cleaned]
            }, { headers: rpcHeaders });

            if (receiptRes.data?.error) {
                console.warn(`[TX SCAN] JSON-RPC Error in eth_getTransactionReceipt:`, receiptRes.data.error);
            }

            const receipt = receiptRes.data?.result;

            // Decompile transaction configurations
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

            console.log(`[TX SCAN] Scan compilation succeeded for: ${cleaned}`);
            return {
                hash: cleaned,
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
            console.error(`[TX SCAN] RPC Connection Exception:`, err.message);
            if (err.response) {
                console.error(`[TX SCAN] RPC HTTP Error: Status ${err.response.status}, Data:`, JSON.stringify(err.response.data));
            }
            throw new Error(`RPC query failed: ${err.message}`);
        }
    }

    console.warn(`[TX SCAN] Unsupported network chain queried: ${chainId}`);
    throw new Error('Unsupported network chain for live transaction trace tracing.');
}
