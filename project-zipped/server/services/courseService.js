import { getDB } from '../database.js';

export async function getCourses() {
    const db = await getDB();
    const courses = await db.all('SELECT * FROM courses');
    
    return Promise.all(courses.map(async (c) => {
        const chapters = await db.all('SELECT * FROM chapters WHERE course_id = ? ORDER BY chapter_order ASC', [c.id]);
        const quiz = await db.get('SELECT * FROM quizzes WHERE course_id = ?', [c.id]);
        return {
            ...c,
            chapters: chapters.map(ch => ({ title: ch.title, videoUrl: ch.video_url, text: ch.text_content })),
            quiz: quiz ? {
                question: quiz.question,
                options: JSON.parse(quiz.options),
                correctIndex: quiz.correct_index
            } : null
        };
    }));
}

export async function getCourseById(id) {
    const db = await getDB();
    const course = await db.get('SELECT * FROM courses WHERE id = ?', [id]);
    if (!course) return null;

    const chapters = await db.all('SELECT * FROM chapters WHERE course_id = ? ORDER BY chapter_order ASC', [id]);
    const quiz = await db.get('SELECT * FROM quizzes WHERE course_id = ?', [id]);

    return {
        ...course,
        chapters: chapters.map(ch => ({ title: ch.title, videoUrl: ch.video_url, text: ch.text_content })),
        quiz: quiz ? {
            question: quiz.question,
            options: JSON.parse(quiz.options),
            correctIndex: quiz.correct_index
        } : null
    };
}

export async function createCourse({ id, title, description, difficulty, duration, icon, chapters = [], quiz = null }) {
    const db = await getDB();
    
    // Use transaction for safe multi-table inserts
    await db.run('BEGIN TRANSACTION');
    try {
        await db.run(
            'INSERT INTO courses (id, title, description, difficulty, duration, icon) VALUES (?, ?, ?, ?, ?, ?)',
            [id, title, description, difficulty, duration, icon]
        );

        if (chapters.length > 0) {
            for (let i = 0; i < chapters.length; i++) {
                const ch = chapters[i];
                await db.run(
                    'INSERT INTO chapters (id, course_id, chapter_order, title, video_url, text_content) VALUES (?, ?, ?, ?, ?, ?)',
                    [`ch-${id}-${i}`, id, i + 1, ch.title, ch.videoUrl, ch.text]
                );
            }
        }

        if (quiz) {
            await db.run(
                'INSERT INTO quizzes (course_id, question, options, correct_index) VALUES (?, ?, ?, ?)',
                [id, quiz.question, JSON.stringify(quiz.options), quiz.correctIndex]
            );
        }

        await db.run('COMMIT');
        return getCourseById(id);
    } catch (err) {
        await db.run('ROLLBACK');
        throw err;
    }
}

export async function updateCourse(id, { title, description, difficulty, duration, icon, chapters = [], quiz = null }) {
    const db = await getDB();
    
    await db.run('BEGIN TRANSACTION');
    try {
        await db.run(
            'UPDATE courses SET title = ?, description = ?, difficulty = ?, duration = ?, icon = ? WHERE id = ?',
            [title, description, difficulty, duration, icon, id]
        );

        // Delete old chapters and write new ones
        await db.run('DELETE FROM chapters WHERE course_id = ?', [id]);
        if (chapters.length > 0) {
            for (let i = 0; i < chapters.length; i++) {
                const ch = chapters[i];
                await db.run(
                    'INSERT INTO chapters (id, course_id, chapter_order, title, video_url, text_content) VALUES (?, ?, ?, ?, ?, ?)',
                    [`ch-${id}-${i}`, id, i + 1, ch.title, ch.videoUrl, ch.text]
                );
            }
        }

        // Delete old quiz and write new
        await db.run('DELETE FROM quizzes WHERE course_id = ?', [id]);
        if (quiz) {
            await db.run(
                'INSERT INTO quizzes (course_id, question, options, correct_index) VALUES (?, ?, ?, ?)',
                [id, quiz.question, JSON.stringify(quiz.options), quiz.correctIndex]
            );
        }

        await db.run('COMMIT');
        return getCourseById(id);
    } catch (err) {
        await db.run('ROLLBACK');
        throw err;
    }
}

export async function deleteCourse(id) {
    const db = await getDB();
    // Cascade settings delete chapters and quiz automatically
    return db.run('DELETE FROM courses WHERE id = ?', [id]);
}
