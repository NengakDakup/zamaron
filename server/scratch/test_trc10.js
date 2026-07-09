import axios from 'axios';

const ASSET_ID = '1002000'; // BTT Old TRC-10 ID

function hexToString(hex) {
    if (!hex) return '';
    let str = '';
    for (let i = 0; i < hex.length; i += 2) {
        str += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
    }
    return str;
}

async function run() {
    try {
        console.log(`Querying TRC-10 details for: ${ASSET_ID}`);
        const res = await axios.post('https://api.trongrid.io/wallet/getassetissuebyid', { value: ASSET_ID });
        console.log(`Raw response:`, res.data);
        if (res.data) {
            const rawName = res.data.name;
            const rawSymbol = res.data.abbr;
            console.log(`Decoded Name:`, hexToString(rawName));
            console.log(`Decoded Symbol:`, hexToString(rawSymbol));
            console.log(`Precision:`, res.data.precision);
        }
    } catch (e) {
        console.error(`Failed:`, e.message);
    }
}

run();
