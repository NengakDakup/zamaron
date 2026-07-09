// Predefined safe and scam tokens for quick local tests
export const PRESET_TOKENS = {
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

export const PRESET_TXS = {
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
