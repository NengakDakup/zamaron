import axios from 'axios';

async function run() {
    const url = 'https://api.coingecko.com/api/v3/simple/price?ids=ethereum,binancecoin,matic-network,solana,tron&vs_currencies=usd';
    console.log(`Querying CoinGecko Prices: ${url}`);
    try {
        const res = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0'
            }
        });
        console.log(`Success!`, res.data);
    } catch (e) {
        console.error(`Failed: ${e.message}`);
    }
}

run();
