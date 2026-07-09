import axios from 'axios';

const SUBDOMAINS = [
    'bnb',
    'binance',
    'bsc-explorer',
    'bnbchain',
    'bscscan'
];

async function testSubdomain(sub) {
    const url = `https://${sub}.blockscout.com/api/v2/addresses/0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045/token-balances`;
    console.log(`Pinging: ${url}`);
    try {
        const res = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
            }
        });
        console.log(`SUCCESS on ${sub}! Status: ${res.status}`);
        return true;
    } catch (e) {
        console.log(`Failed on ${sub}: ${e.message}`);
        return false;
    }
}

async function run() {
    for (const sub of SUBDOMAINS) {
        const ok = await testSubdomain(sub);
        if (ok) break;
    }
}

run();
