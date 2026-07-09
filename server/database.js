import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import bcrypt from 'bcryptjs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, 'database.sqlite');

let dbConnection = null;

export async function getDB() {
    if (dbConnection) return dbConnection;

    dbConnection = await open({
        filename: dbPath,
        driver: sqlite3.Database
    });

    return dbConnection;
}

export async function initDB() {
    const db = await getDB();

    // Enable foreign keys
    await db.run('PRAGMA foreign_keys = ON');

    // Create Tables
    await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            wallet_address TEXT, -- Removed UNIQUE constraint to allow multiple accounts/sandbox linking
            role TEXT DEFAULT 'User',
            plan_id TEXT DEFAULT 'free',
            status TEXT DEFAULT 'Active',
            scans_this_month INTEGER DEFAULT 0
        );

        CREATE TABLE IF NOT EXISTS courses (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            description TEXT NOT NULL,
            difficulty TEXT CHECK(difficulty IN ('Beginner', 'Intermediate', 'Expert')),
            duration TEXT NOT NULL,
            icon TEXT DEFAULT 'school'
        );

        CREATE TABLE IF NOT EXISTS chapters (
            id TEXT PRIMARY KEY,
            course_id TEXT NOT NULL,
            chapter_order INTEGER NOT NULL,
            title TEXT NOT NULL,
            video_url TEXT,
            text_content TEXT NOT NULL,
            FOREIGN KEY (course_id) REFERENCES courses (id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS quizzes (
            course_id TEXT PRIMARY KEY,
            question TEXT NOT NULL,
            options TEXT NOT NULL, -- JSON string representation
            correct_index INTEGER NOT NULL,
            FOREIGN KEY (course_id) REFERENCES courses (id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS plans (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            price TEXT NOT NULL,
            scan_limit TEXT NOT NULL,
            features TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS logs (
            id TEXT PRIMARY KEY,
            time TEXT NOT NULL,
            type TEXT NOT NULL,
            message TEXT NOT NULL,
            level TEXT NOT NULL
        );
    `);

    // Perform database migration check for existing users table
    try {
        await db.run('ALTER TABLE users ADD COLUMN scans_this_month INTEGER DEFAULT 0');
        console.log('[Database Migration] Added scans_this_month column to users table.');
    } catch (e) {
        // Column already exists, ignore error
    }

    // Seed default credentials
    const adminCheck = await db.get('SELECT * FROM users WHERE role = ?', ['Admin']);
    if (!adminCheck) {
        const adminHash = await bcrypt.hash('admin123', 10);
        await db.run(
            'INSERT INTO users (username, email, password_hash, role, plan_id, status) VALUES (?, ?, ?, ?, ?, ?)',
            ['admin', 'admin@zamaron.io', adminHash, 'Admin', 'enterprise', 'Active']
        );
        console.log('Seeded Admin account (admin / admin123)');
    }

    const userCheck = await db.get('SELECT * FROM users WHERE username = ?', ['user']);
    if (!userCheck) {
        const userHash = await bcrypt.hash('user123', 10);
        await db.run(
            'INSERT INTO users (username, email, password_hash, role, plan_id, status) VALUES (?, ?, ?, ?, ?, ?)',
            ['user', 'user@zamaron.io', userHash, 'User', 'free', 'Active']
        );
        console.log('Seeded Standard User account (user / user123)');
    }

    // Seed default plans
    const planCheck = await db.get('SELECT * FROM plans');
    if (!planCheck) {
        await db.run(
            'INSERT INTO plans (id, name, price, scan_limit, features) VALUES (?, ?, ?, ?, ?)',
            ['free', 'Free Tier', '$0', '10 scans/mo', 'Basic learning hub, Standard token scans']
        );
        await db.run(
            'INSERT INTO plans (id, name, price, scan_limit, features) VALUES (?, ?, ?, ?, ?)',
            ['pro', 'Pro Protocol', '$29', 'Unlimited scans', 'Advanced course catalog, Priority AI Mentor, Deep contract audits']
        );
        await db.run(
            'INSERT INTO plans (id, name, price, scan_limit, features) VALUES (?, ?, ?, ?, ?)',
            ['enterprise', 'Enterprise API', '$199', 'Unlimited scans', 'Dedicated RPC nodes, Web3 API access, Custom threat feeds']
        );
        console.log('Seeded default plans configurations');
    }

    // Seed initial logs
    const logCheck = await db.get('SELECT * FROM logs');
    if (!logCheck) {
        await db.run(
            'INSERT INTO logs (id, time, type, message, level) VALUES (?, ?, ?, ?, ?)',
            ['l-1', 'Just now', 'Audit', 'User Sarah Connor claimed Academy Certificate for DeFi Architecture 101', 'info']
        );
        await db.run(
            'INSERT INTO logs (id, time, type, message, level) VALUES (?, ?, ?, ?, ?)',
            ['l-2', '5m ago', 'Security', 'Token analyzer flagged 0x52bc...1a45 as Honeypot Scam (High Risk)', 'warning']
        );
        await db.run(
            'INSERT INTO logs (id, time, type, message, level) VALUES (?, ?, ?, ?, ?)',
            ['l-3', '20m ago', 'Access', 'Administrator activated simulated access override console', 'info']
        );
        console.log('Seeded default platform logs');
    }

    // Seed default courses
    const courseCheck = await db.get('SELECT * FROM courses');
    if (!courseCheck) {
        const c1Id = '1';
        await db.run(
            'INSERT INTO courses (id, title, description, difficulty, duration, icon) VALUES (?, ?, ?, ?, ?, ?)',
            [c1Id, 'DeFi Architecture 101', 'Comprehensive guide to liquidity pools, automated market makers (AMMs), and yield protocols.', 'Beginner', '4 hours', 'token']
        );
        
        await db.run(
            'INSERT INTO chapters (id, course_id, chapter_order, title, video_url, text_content) VALUES (?, ?, ?, ?, ?, ?)',
            ['c1-1', c1Id, 1, 'Introduction to Constant Product Market Makers', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'Automated Market Makers (AMMs) replace traditional order books with pooled liquidity assets. The Uniswap constant product formula x * y = k ensures trade availability regardless of order size.']
        );

        await db.run(
            'INSERT INTO chapters (id, course_id, chapter_order, title, video_url, text_content) VALUES (?, ?, ?, ?, ?, ?)',
            ['c1-2', c1Id, 2, 'Liquidity Pools and Fee Generation', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'Liquidity Providers (LPs) deposit pairs of tokens in equal values. In exchange, they receive LP tokens representing their pool share and earn a percentage of transaction fees.']
        );

        await db.run(
            'INSERT INTO quizzes (course_id, question, options, correct_index) VALUES (?, ?, ?, ?)',
            [c1Id, 'Which formula describes the constant product market maker algorithm utilized by Uniswap V2?', JSON.stringify(['x + y = k', 'x * y = k', 'x^2 + y^2 = k', 'x / y = k']), 1]
        );

        const c2Id = '2';
        await db.run(
            'INSERT INTO courses (id, title, description, difficulty, duration, icon) VALUES (?, ?, ?, ?, ?, ?)',
            [c2Id, 'Advanced Smart Contract Security', 'Deep dive into Solidity vulnerability patterns, reentrancy attacks, flash loan exploits, and mitigation.', 'Expert', '8 hours', 'terminal']
        );
        
        await db.run(
            'INSERT INTO chapters (id, course_id, chapter_order, title, video_url, text_content) VALUES (?, ?, ?, ?, ?, ?)',
            ['c2-1', c2Id, 1, 'Understanding Reentrancy exploits', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'Reentrancy occurs when a smart contract sends funds to an untrusted contract BEFORE updating its state balance record, permitting recursive transfer loops.']
        );

        await db.run(
            'INSERT INTO chapters (id, course_id, chapter_order, title, video_url, text_content) VALUES (?, ?, ?, ?, ?, ?)',
            ['c2-2', c2Id, 2, 'Flash Loan Oracles Manipulation', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'Flash loans allow borrowing millions in assets with zero collateral, provided the loan is repaid in the same block. Attackers leverage this to manipulate thin price oracles.']
        );

        await db.run(
            'INSERT INTO quizzes (course_id, question, options, correct_index) VALUES (?, ?, ?, ?)',
            [c2Id, 'What is the recommended design pattern to prevent reentrancy attacks in Solidity?', JSON.stringify(['Flash Loan arbitrage guards', 'Checks-Effects-Interactions pattern', 'Proxy contract upgrading', 'Fallback function redirection']), 1]
        );

        console.log('Seeded initial course library data');
    }

    console.log('SQLite database successfully initialized');
}
