import axios from 'axios';

const WALLET = 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t';

const ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
const ALPHABET_MAP = {};
for (let i = 0; i < ALPHABET.length; i++) {
    ALPHABET_MAP[ALPHABET.charAt(i)] = i;
}

function decodeBase58(string) {
    if (string.length === 0) return [];
    let bytes = [0];
    for (let i = 0; i < string.length; i++) {
        let c = string.charAt(i);
        if (!(c in ALPHABET_MAP)) throw new Error(`Non-base58 character: ${c}`);
        let value = ALPHABET_MAP[c];
        let carry = value;
        for (let j = 0; j < bytes.length; j++) {
            carry += bytes[j] * 58;
            bytes[j] = carry & 0xff;
            carry >>= 8;
        }
        while (carry > 0) {
            bytes.push(carry & 0xff);
            carry >>= 8;
        }
    }
    for (let i = 0; i < string.length && string.charAt(i) === '1'; i++) {
        bytes.push(0);
    }
    return bytes.reverse();
}

function base58ToHex(address) {
    const bytes = decodeBase58(address);
    // Trim the last 4 checksum bytes
    const bodyBytes = bytes.slice(0, -4);
    // Convert to hex string
    return bodyBytes.map(b => b.toString(16).padStart(2, '0')).join('');
}

async function run() {
    try {
        const hex = base58ToHex(WALLET);
        console.log(`Successfully converted ${WALLET} to hex: ${hex}`);

        console.log(`Querying getaccount with Hex:`);
        const accRes = await axios.post('https://api.trongrid.io/wallet/getaccount', { address: hex });
        console.log(`getaccount success! Raw balance (in SUN):`, accRes.data?.balance);
        console.log(`Nominal TRX Balance:`, (accRes.data?.balance || 0) / 1e6);
    } catch (e) {
        console.error(`Failed:`, e.message);
    }
}

run();
