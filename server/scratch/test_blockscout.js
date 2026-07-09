import axios from 'axios';

const WALLET = '0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045';
const INSTANCES = {
    'Ethereum': 'https://eth.blockscout.com',
    'Polygon': 'https://polygon.blockscout.com',
    'Arbitrum': 'https://arbitrum.blockscout.com',
    'Optimism': 'https://optimism.blockscout.com',
    'BSC': 'https://bsc.blockscout.com'
};

async function testInstance(name, baseUrl) {
    const url = `${baseUrl}/api/v2/addresses/${WALLET}/token-balances`;
    console.log(`\nTesting ${name}: ${url}`);
    try {
        const res = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
            }
        });
        console.log(`Success! Status: ${res.status}`);
        console.log(`Data Type:`, typeof res.data, Array.isArray(res.data) ? `Array (Length: ${res.data.length})` : 'Object');
        if (Array.isArray(res.data)) {
            console.log(`Found ${res.data.length} tokens.`);
            if (res.data.length > 0) {
                const sample = res.data[0];
                console.log(`Sample Token:`, {
                    address: sample.token?.address,
                    name: sample.token?.name,
                    symbol: sample.token?.symbol,
                    decimals: sample.token?.decimals,
                    value: sample.value
                });
            }
        }
    } catch (e) {
        console.log(`Failed: ${e.message}`);
        if (e.response) {
            console.log(`Response Code:`, e.response.status);
            console.log(`Response Data:`, JSON.stringify(e.response.data).substring(0, 200));
        }
    }
}

async function run() {
    for (const [name, url] of Object.entries(INSTANCES)) {
        await testInstance(name, url);
    }
}

run();
