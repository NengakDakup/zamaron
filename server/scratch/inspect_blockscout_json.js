import axios from 'axios';

const WALLET = '0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045';
const URL = `https://eth.blockscout.com/api/v2/addresses/${WALLET}/token-balances`;

async function run() {
    try {
        const res = await axios.get(URL, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
            }
        });
        if (Array.isArray(res.data) && res.data.length > 0) {
            console.log(`Full Token Item JSON Structure:`);
            console.log(JSON.stringify(res.data[0], null, 2));
        } else {
            console.log(`No tokens found or invalid structure.`);
        }
    } catch (e) {
        console.error(`Failed:`, e.message);
    }
}
run();
