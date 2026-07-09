import axios from 'axios';

const WALLET = '8NQ32SyFKD1d5kenq4oM8Da6C6J9TQSMW1uAgFRveEQr';
const NODES = [
    'https://api.mainnet-beta.solana.com',
    'https://solana-rpc.publicnode.com'
];

async function testNode(url) {
    console.log(`\nTesting Node: ${url}`);
    try {
        // Test standard Token program ID
        const res1 = await axios.post(url, {
            jsonrpc: '2.0',
            id: 1,
            method: 'getTokenAccountsByOwner',
            params: [
                WALLET,
                { programId: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA' }, // Canonical Legacy Token ID
                { encoding: 'jsonParsed' }
            ]
        }, { headers: { 'Content-Type': 'application/json' } });
        console.log(`Legacy Token Program: Success! Status: ${res1.status}`);
        console.log(`Result:`, JSON.stringify(res1.data).substring(0, 150));

        // Test Token-2022 program ID
        const res2 = await axios.post(url, {
            jsonrpc: '2.0',
            id: 2,
            method: 'getTokenAccountsByOwner',
            params: [
                WALLET,
                { programId: 'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb' }, // Canonical Token-2022 ID
                { encoding: 'jsonParsed' }
            ]
        }, { headers: { 'Content-Type': 'application/json' } });
        console.log(`Token-2022 Program: Success! Status: ${res2.status}`);
        console.log(`Result:`, JSON.stringify(res2.data).substring(0, 150));
    } catch (e) {
        console.log(`Failed: ${e.message}`);
        if (e.response) {
            console.log(`Response Data:`, JSON.stringify(e.response.data));
        }
    }
}

async function run() {
    for (const node of NODES) {
        await testNode(node);
    }
}

run();
