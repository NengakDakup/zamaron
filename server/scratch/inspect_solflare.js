import axios from 'axios';

async function run() {
    const url = 'https://cdn.jsdelivr.net/gh/solana-labs/token-list@main/src/tokens/solana.tokenlist.json';
    console.log(`Querying Solana Labs CDN: ${url}`);
    try {
        const res = await axios.get(url);
        const data = typeof res.data === 'string' ? JSON.parse(res.data) : res.data;
        
        console.log(`Success! Total tokens in list:`, data.tokens?.length);
        console.log(`First token sample:`, data.tokens?.[0]);
        
        const testMints = [
            'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v', // USDC
            'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB', // USDT
            'So11111111111111111111111111111111111111112'  // WSOL
        ];
        
        testMints.forEach(mint => {
            const found = data.tokens?.find(t => t.address === mint);
            console.log(`\nSearching for ${mint}:`);
            console.log(found ? `FOUND! Name: ${found.name}, Symbol: ${found.symbol}` : 'NOT FOUND');
        });
        
    } catch (e) {
        console.error('Failed:', e.message);
    }
}
run();
