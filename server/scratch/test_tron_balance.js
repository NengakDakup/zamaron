import axios from 'axios';

const WALLET = 'TWD9650h6vX9sUp1X7N5zC7ZtdkH9YyS7A';

async function run() {
    // 1. Test low-level /wallet/getaccount
    console.log(`Pinging low-level /wallet/getaccount with base58:`);
    try {
        const res = await axios.post('https://api.trongrid.io/wallet/getaccount', { address: WALLET });
        console.log(`getaccount balance key:`, res.data?.balance);
    } catch (e) {
        console.log(`getaccount failed:`, e.message);
    }

    // 2. Test high-level /v1/accounts/{address}
    console.log(`\nPinging high-level /v1/accounts/${WALLET}:`);
    try {
        const res = await axios.get(`https://api.trongrid.io/v1/accounts/${WALLET}`);
        const data = res.data?.data?.[0];
        if (data) {
            console.log(`v1/accounts native balance key:`, data.balance);
            console.log(`v1/accounts keys:`, Object.keys(data).filter(k => k.toLowerCase().includes('balance')));
            console.log(`v1/accounts sample data:`, {
                balance: data.balance,
                create_time: data.create_time,
                latest_consume_time: data.latest_consume_time
            });
        } else {
            console.log(`No data array returned.`);
        }
    } catch (e) {
        console.log(`v1/accounts failed:`, e.message);
    }
}

run();
