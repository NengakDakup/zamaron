import axios from 'axios';

const MINTS = [
    '6p6xgHyF7AeE6TZkSmFsko444wqoP15icUSqi2jfGiPN',
    'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'
];

async function run() {
    const query = MINTS.join(',');
    const url = `https://api.gopluslabs.io/api/v1/solana/token_security?addresses=${query}`;
    console.log(`Querying: ${url}`);
    try {
        const res = await axios.get(url);
        console.log(`Status: ${res.status}`);
        console.log(`Response Code:`, res.data?.code);
        console.log(`Response Keys:`, res.data?.result ? Object.keys(res.data.result) : 'None');
        console.log(`Sample Data:`, JSON.stringify(res.data?.result?.[MINTS[0]]?.metadata));
    } catch (e) {
        console.error(`Failed: ${e.message}`);
    }
}

run();
