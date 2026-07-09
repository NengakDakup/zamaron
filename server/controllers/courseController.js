import { getCourses, getCourseById, createCourse, updateCourse, deleteCourse } from '../services/courseService.js';

export async function listCourses(req, res) {
    try {
        const courses = await getCourses();
        res.json(courses);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to retrieve course directory list' });
    }
}

export async function getCourse(req, res) {
    try {
        const course = await getCourseById(req.params.id);
        if (!course) {
            return res.status(404).json({ error: 'Course module not found' });
        }
        res.json(course);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to retrieve course details' });
    }
}

export async function addCourse(req, res) {
    const { title, description, difficulty, duration, icon, chapters, quiz } = req.body;

    if (!title || !description) {
        return res.status(400).json({ error: 'Course title and description are required' });
    }

    try {
        const courseId = Date.now().toString();
        const course = await createCourse({
            id: courseId,
            title,
            description,
            difficulty,
            duration,
            icon,
            chapters,
            quiz
        });
        res.status(201).json(course);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to publish new course module' });
    }
}

export async function editCourse(req, res) {
    try {
        const existing = await getCourseById(req.params.id);
        if (!existing) {
            return res.status(404).json({ error: 'Course module not found' });
        }

        const course = await updateCourse(req.params.id, req.body);
        res.json(course);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to update course module parameters' });
    }
}

export async function removeCourse(req, res) {
    try {
        const existing = await getCourseById(req.params.id);
        if (!existing) {
            return res.status(404).json({ error: 'Course module not found' });
        }

        await deleteCourse(req.params.id);
        res.status(204).end();
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to delete course module' });
    }
}
