import { getDB } from '../database.js';

export async function getPlans() {
    const db = await getDB();
    return db.all('SELECT * FROM plans');
}

export async function updatePlan(id, { price, scanLimit, features }) {
    const db = await getDB();
    await db.run(
        'UPDATE plans SET price = ?, scan_limit = ?, features = ? WHERE id = ?',
        [price, scanLimit, features, id]
    );
    return db.get('SELECT * FROM plans WHERE id = ?', [id]);
}

export async function getLogs() {
    const db = await getDB();
    return db.all('SELECT * FROM logs ORDER BY rowid DESC LIMIT 100');
}

export async function createLog({ type, message, level = 'info' }) {
    const db = await getDB();
    const id = `l-${Date.now()}`;
    const time = 'Just now'; // Relative helper matching UI expectations
    await db.run(
        'INSERT INTO logs (id, time, type, message, level) VALUES (?, ?, ?, ?, ?)',
        [id, time, type, message, level]
    );
    return { id, time, type, message, level };
}

export async function clearAllLogs() {
    const db = await getDB();
    return db.run('DELETE FROM logs');
}
