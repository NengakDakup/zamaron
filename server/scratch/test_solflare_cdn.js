import axios from 'axios';

async function run() {
    const url = 'https://cdn.jsdelivr.net/gh/solflare-wallet/token-list@latest/solana-tokenlist.json';
    console.log(`Querying Solflare CDN: ${url}`);
    try {
        const res = await axios.get(url);
        console.log(`Success! Status: ${res.status}`);
        console.log(`Data Type:`, typeof res.data, Array.isArray(res.data) ? `Array (Length: ${res.data.length})` : 'Object');
        if (res.data && res.data.tokens) {
            console.log(`Found ${res.data.tokens.length} tokens inside.`);
            const sample = res.data.tokens.find(t => t.symbol === 'USDC');
            console.log(`Sample USDC Token:`, sample);
        }
    } catch (e) {
        console.error(`Failed: ${e.message}`);
    }
}

run();
