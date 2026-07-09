import axios from 'axios';

const TRON_GRID_API = 'https://api.trongrid.io/wallet/gettransactionbyid';
const TRON_ACCOUNT_API = 'https://api.trongrid.io/wallet/getaccount';

const HEADERS = {
    'Content-Type': 'application/json'
};

function hexToString(hex) {
    if (!hex) return '';
    let str = '';
    for (let i = 0; i < hex.length; i += 2) {
        str += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
    }
    return str;
}

export async function fetchTronTx(hash) {
    try {
        console.log(`[Tron HTTP] Querying gettransactionbyid from: ${TRON_GRID_API}`);
        const response = await axios.post(TRON_GRID_API, { value: hash }, { headers: HEADERS });

        const tx = response.data;
        if (!tx || !tx.txID) {
            throw new Error('Transaction hash not found on the TRON network.');
        }

        // Decompile parameters
        const blockNumber = tx.raw_data?.ref_block_num ? tx.raw_data.ref_block_num.toString() : 'Unknown';
        const isSuccess = tx.ret && tx.ret[0]?.contractRet === 'SUCCESS';
        
        const contract = tx.raw_data?.contract?.[0];
        const contractType = contract?.type || 'TriggerSmartContract';
        const ownerHex = contract?.parameter?.value?.owner_address || 'Unknown';
        const toHex = contract?.parameter?.value?.to_address || contract?.parameter?.value?.contract_address || 'Unknown';

        let txType = 'Smart Contract Call';
        let txSummary = 'TRON smart contract transaction trace verified.';
        const trace = [];

        trace.push({ step: '1. User signs TRON transaction block payload.', status: 'info' });

        if (contractType === 'TransferContract') {
            txType = 'TRX Transfer';
            const amountSun = contract?.parameter?.value?.amount || 0;
            const amountTrx = (amountSun / 1e6).toFixed(4);
            txSummary = `VERIFIED TRX transfer: ${amountTrx} TRX transferred to recipient.`;
            trace.push({ step: `2. Executed TransferContract of ${amountTrx} TRX.`, status: 'info' });
        } else if (contractType === 'TriggerSmartContract') {
            txType = 'TRC-20 Call';
            const dataHex = contract?.parameter?.value?.data || '';
            if (dataHex.startsWith('095ea7b3') || dataHex.startsWith('approve')) {
                txType = 'TRC-20 Approval';
                txSummary = 'TRC-20 approval invocation. Checking spender authority limits.';
                trace.push({ step: '2. Contract approve() triggered.', status: 'warning' });
            } else if (dataHex.startsWith('a9059cbb') || dataHex.startsWith('transfer')) {
                txType = 'TRC-20 Transfer';
                txSummary = 'TRC-20 token transfer execution trace verified.';
                trace.push({ step: '2. Contract transfer() triggered.', status: 'info' });
            } else {
                txSummary = 'Invoked custom TRON smart contract trigger.';
                trace.push({ step: '2. TriggerSmartContract instruction executed.', status: 'info' });
            }
        }

        trace.push({
            step: `3. Execution status: ${isSuccess ? 'SUCCESS' : 'FAILED'}`,
            status: isSuccess ? 'info' : 'error'
        });

        // Simple Hex to readable address helper
        const formatAddress = (addr) => {
            if (addr.length > 10) {
                return addr.substring(0, 6) + '...' + addr.substring(addr.length - 6);
            }
            return addr;
        };

        return {
            hash,
            status: isSuccess ? 'Clean' : 'Failed',
            type: txType,
            from: formatAddress(ownerHex),
            to: formatAddress(toHex),
            value: contractType === 'TransferContract' ? `${(contract?.parameter?.value?.amount / 1e6).toFixed(2)} TRX` : '0 TRX (Trigger)',
            gasUsed: tx.raw_data?.fee_limit ? `${tx.raw_data.fee_limit.toLocaleString()} Energy` : 'N/A',
            blockNumber,
            summary: txSummary,
            trace
        };
    } catch (err) {
        console.error(`[Tron Helper Exception]`, err.message);
        throw new Error(`Tron trace query failed: ${err.message}`);
    }
}

const ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
const ALPHABET_MAP = {};
for (let i = 0; i < ALPHABET.length; i++) {
    ALPHABET_MAP[ALPHABET.charAt(i)] = i;
}

function decodeBase58(string) {
    if (string.length === 0) return [];
    let bytes = [0];
    for (let i = 0; i < string.length; i++) {
        let c = string.charAt(i);
        if (!(c in ALPHABET_MAP)) throw new Error(`Non-base58 character: ${c}`);
        let value = ALPHABET_MAP[c];
        let carry = value;
        for (let j = 0; j < bytes.length; j++) {
            carry += bytes[j] * 58;
            bytes[j] = carry & 0xff;
            carry >>= 8;
        }
        while (carry > 0) {
            bytes.push(carry & 0xff);
            carry >>= 8;
        }
    }
    for (let i = 0; i < string.length && string.charAt(i) === '1'; i++) {
        bytes.push(0);
    }
    return bytes.reverse();
}

function base58ToHex(address) {
    try {
        const bytes = decodeBase58(address);
        const bodyBytes = bytes.slice(0, -4);
        return bodyBytes.map(b => b.toString(16).padStart(2, '0')).join('');
    } catch (e) {
        console.error('[Tron Helper] Base58ToHex conversion failed:', e.message);
        return address;
    }
}

export async function fetchTronWalletBalances(address, nativePrice) {
    try {
        console.log(`[Tron Wallet Balance] Fetching balances for: ${address}`);
        const hexAddress = base58ToHex(address);
        console.log(`[Tron Wallet Balance] Hex translation: ${hexAddress}`);
        
        // 1. Query TRON native account data using hex address format
        const accountRes = await axios.post(TRON_ACCOUNT_API, { address: hexAddress }, { headers: HEADERS });
        const balanceSun = accountRes.data?.balance || 0;
        const nativeVal = (balanceSun / 1e6).toFixed(4);
        const nativeUsdValue = (parseFloat(nativeVal) * nativePrice).toFixed(2);

        const parsedTokens = [];
        const trc10Tokens = [];
        const activeTrc20Contracts = [];

        // 2. Extract TRC-10 token assets if present
        if (Array.isArray(accountRes.data?.assetV2)) {
            accountRes.data.assetV2.forEach(tok => {
                const balanceVal = parseInt(tok.value || '0');
                if (balanceVal > 0) {
                    trc10Tokens.push({
                        id: tok.key,
                        rawBalance: balanceVal
                    });
                }
            });
        }

        // Dynamically resolve TRC-10 names/symbols
        if (trc10Tokens.length > 0) {
            try {
                console.log(`[Tron Wallet Balance] Resolving ${trc10Tokens.length} TRC-10 assets dynamically...`);
                const trc10Promises = trc10Tokens.map(tok => 
                    axios.post('https://api.trongrid.io/wallet/getassetissuebyid', { value: tok.id.toString() }, { headers: HEADERS })
                        .then(res => {
                            if (res.data && res.data.id) {
                                const name = hexToString(res.data.name) || 'TRON TRC-10 Token';
                                const symbol = hexToString(res.data.abbr) || 'TRC10';
                                const decimals = res.data.precision || 6;
                                const balance = (tok.rawBalance / Math.pow(10, decimals)).toFixed(4);
                                
                                return {
                                    symbol,
                                    name,
                                    balance,
                                    usdValue: '0.00',
                                    contract: tok.id.toString()
                                };
                            }
                            return null;
                        })
                        .catch(() => null)
                );

                const resolvedTrc10 = await Promise.all(trc10Promises);
                resolvedTrc10.forEach(tok => {
                    if (tok && parseFloat(tok.balance) > 0) {
                        parsedTokens.push(tok);
                    }
                });
            } catch (err) {
                console.warn('[Tron Wallet Balance] Dynamic TRC-10 query failed:', err.message);
            }
        }

        // 3. Extract TRC-20 token holdings from Tron Grid API endpoint
        const detailsUrl = `https://api.trongrid.io/v1/accounts/${address}`;
        const detailsRes = await axios.get(detailsUrl);
        const trc20Balances = detailsRes.data?.data?.[0]?.trc20;
        
        if (Array.isArray(trc20Balances)) {
            trc20Balances.forEach(tokObj => {
                Object.entries(tokObj).forEach(([contractAddr, balanceStr]) => {
                    const tokWei = BigInt(balanceStr);
                    // Match popular tokens for decimal factor; default to 6 decimals (standard for Tron tokens like USDT)
                    const decimals = contractAddr === 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t' ? 6 : 
                                     contractAddr === 'TE2RzoSVdFy9zsBYVcjvDTCm9tstjdf96E' ? 6 : 18;
                    const divisor = Math.pow(10, decimals);
                    const balanceVal = (Number(tokWei) / divisor);

                    if (balanceVal > 0) {
                        const formatted = balanceVal.toFixed(4);
                        if (parseFloat(formatted) > 0) {
                            const isUSDT = contractAddr === 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t';
                            const isUSDC = contractAddr === 'TE2RzoSVdFy9zsBYVcjvDTCm9tstjdf96E';
                            
                            const tokenSymbol = isUSDT ? 'USDT' : isUSDC ? 'USDC' : contractAddr.substring(0, 4).toUpperCase();
                            const tokenName = isUSDT ? 'Tether USD' : isUSDC ? 'USD Coin' : 'TRC-20 Token';
                            const usdPrice = (isUSDT || isUSDC) ? 1.00 : 0.00;
                            const usdValue = (parseFloat(formatted) * usdPrice).toFixed(2);

                            parsedTokens.push({
                                symbol: tokenSymbol,
                                name: tokenName,
                                balance: formatted,
                                usdValue,
                                contract: contractAddr
                            });

                            if (!isUSDT && !isUSDC && !activeTrc20Contracts.includes(contractAddr)) {
                                activeTrc20Contracts.push(contractAddr);
                            }
                        }
                    }
                });
            });
        }

        // Dynamically resolve remaining custom TRC-20 tokens via DexScreener
        if (activeTrc20Contracts.length > 0) {
            try {
                const queryContracts = activeTrc20Contracts.slice(0, 8);
                console.log(`[Tron Wallet Balance] Querying DexScreener for custom TRC-20 tokens:`, queryContracts);

                const metaPromises = queryContracts.map(contract =>
                    axios.get(`https://api.dexscreener.com/latest/dex/tokens/${contract}`)
                        .then(res => {
                            const pair = res.data?.pairs?.[0];
                            if (pair) {
                                const isBase = pair.baseToken?.address === contract;
                                const matchedToken = isBase ? pair.baseToken : pair.quoteToken;
                                if (matchedToken && matchedToken.address === contract) {
                                    return {
                                        contract,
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
                            if (tok.contract === res.contract) {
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
                console.warn('[Tron Wallet Balance] Dynamic TRC-20 query warning:', err.message);
            }
        }

        return {
            nativeSymbol: 'TRX',
            nativeBalance: nativeVal,
            nativeUsdValue,
            tokens: parsedTokens
        };
    } catch (err) {
        console.error(`[Tron Wallet Exception]`, err.message);
        throw new Error(`Tron wallet balance lookup failed: ${err.message}`);
    }
}
