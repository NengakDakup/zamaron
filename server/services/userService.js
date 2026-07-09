import { getDB } from '../database.js';

export async function findUserByEmail(email) {
    const db = await getDB();
    return db.get('SELECT * FROM users WHERE email = ?', [email]);
}

export async function findUserByUsername(username) {
    const db = await getDB();
    return db.get('SELECT * FROM users WHERE username = ?', [username]);
}

export async function getUserById(id) {
    const db = await getDB();
    return db.get('SELECT * FROM users WHERE id = ?', [id]);
}

export async function createUser({ username, email, passwordHash, walletAddress = null, role = 'User', planId = 'free' }) {
    const db = await getDB();
    const result = await db.run(
        'INSERT INTO users (username, email, password_hash, wallet_address, role, plan_id, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [username, email, passwordHash, walletAddress, role, planId, 'Active']
    );
    return { id: result.lastID, username, email, role, planId, status: 'Active', wallet_address: walletAddress };
}

export async function getAllUsers() {
    const db = await getDB();
    return db.all('SELECT id, username, email, wallet_address, role, plan_id, status FROM users');
}

export async function updateUserPlanAndStatus(id, planId, status) {
    const db = await getDB();
    await db.run(
        'UPDATE users SET plan_id = ?, status = ? WHERE id = ?',
        [planId, status, id]
    );
    return getUserById(id);
}

export async function updateUser(id, { username, passwordHash, walletAddress }) {
    const db = await getDB();
    if (passwordHash) {
        await db.run(
            'UPDATE users SET username = ?, password_hash = ?, wallet_address = ? WHERE id = ?',
            [username, passwordHash, walletAddress, id]
        );
    } else {
        await db.run(
            'UPDATE users SET username = ?, wallet_address = ? WHERE id = ?',
            [username, walletAddress, id]
        );
    }
    return getUserById(id);
}
