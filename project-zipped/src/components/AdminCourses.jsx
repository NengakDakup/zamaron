import { useState, useEffect } from 'react';
import { apiFetch } from '../utils/api';

function Icon({ children, className = '', filled = false }) {
    return (
        <span
            aria-hidden="true"
            className={`material-symbols-outlined ${className}`}
            style={filled ? { fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" } : undefined}
        >
            {children}
        </span>
    );
}

export default function AdminCourses() {
    const [courses, setCourses] = useState([]);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingCourseId, setEditingCourseId] = useState(null);
    const [error, setError] = useState('');

    // Form states
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [difficulty, setDifficulty] = useState('Beginner');
    const [duration, setDuration] = useState('');
    const [icon, setIcon] = useState('school');

    // Chapters list builder
    const [chapters, setChapters] = useState([
        { title: 'Chapter 1: Intro', videoUrl: '', text: '' }
    ]);

    // Quiz builder
    const [quizQuestion, setQuizQuestion] = useState('');
    const [quizOptions, setQuizOptions] = useState(['', '', '', '']);
    const [quizCorrectIndex, setQuizCorrectIndex] = useState(0);

    const token = localStorage.getItem('token');

    const fetchCoursesList = async () => {
        try {
            setError('');
            const res = await apiFetch('/api/v1/courses');
            if (!res.ok) throw new Error('Failed to retrieve public courses catalog');
            const data = await res.json();
            setCourses(data);
        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        fetchCoursesList();
    }, []);

    const handleAddChapterField = () => {
        setChapters([...chapters, { title: `Chapter ${chapters.length + 1}`, videoUrl: '', text: '' }]);
    };

    const handleChapterChange = (index, field, value) => {
        const updated = [...chapters];
        updated[index][field] = value;
        setChapters(updated);
    };

    const handleRemoveChapterField = (index) => {
        if (chapters.length === 1) return;
        const updated = chapters.filter((_, idx) => idx !== index);
        setChapters(updated);
    };

    const handleQuizOptionChange = (index, value) => {
        const updated = [...quizOptions];
        updated[index] = value;
        setQuizOptions(updated);
    };

    const handleOpenCreateForm = () => {
        setEditingCourseId(null);
        setTitle('');
        setDescription('');
        setDifficulty('Beginner');
        setDuration('');
        setIcon('school');
        setChapters([{ title: 'Chapter 1: Intro', videoUrl: '', text: '' }]);
        setQuizQuestion('');
        setQuizOptions(['', '', '', '']);
        setQuizCorrectIndex(0);
        setIsFormOpen(true);
    };

    const handleOpenEditForm = (course) => {
        setEditingCourseId(course.id);
        setTitle(course.title);
        setDescription(course.description);
        setDifficulty(course.difficulty);
        setDuration(course.duration);
        setIcon(course.icon || 'school');
        setChapters(course.chapters && course.chapters.length > 0 ? course.chapters : [{ title: 'Chapter 1: Intro', videoUrl: '', text: '' }]);
        if (course.quiz) {
            setQuizQuestion(course.quiz.question || '');
            setQuizOptions(course.quiz.options || ['', '', '', '']);
            setQuizCorrectIndex(course.quiz.correctIndex || 0);
        } else {
            setQuizQuestion('');
            setQuizOptions(['', '', '', '']);
            setQuizCorrectIndex(0);
        }
        setIsFormOpen(true);
    };

    const handleSaveCourse = async (e) => {
        e.preventDefault();
        setError('');

        if (!title || !description || !quizQuestion) {
            alert('Please provide a course title, description, and quiz questions.');
            return;
        }

        const payload = {
            title,
            description,
            difficulty,
            duration: duration || '2 hours',
            icon,
            chapters: chapters.filter(c => c.title.trim() !== ''),
            quiz: {
                question: quizQuestion,
                options: quizOptions.filter(o => o.trim() !== ''),
                correctIndex: parseInt(quizCorrectIndex)
            }
        };

        try {
            let res;
            if (editingCourseId) {
                res = await apiFetch(`/api/v1/courses/${editingCourseId}`, {
                    method: 'PUT',
                    body: payload
                });
            } else {
                res = await apiFetch('/api/v1/courses', {
                    method: 'POST',
                    body: payload
                });
            }

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || 'Failed to publish course path');
            }

            setIsFormOpen(false);
            fetchCoursesList();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleDeleteCourse = async (id) => {
        if (!confirm('Are you sure you want to delete this course from the public academy catalog?')) return;
        try {
            setError('');
            const res = await apiFetch(`/api/v1/courses/${id}`, {
                method: 'DELETE'
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || 'Failed to delete course');
            }

            fetchCoursesList();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="p-8 max-w-[1280px] mx-auto w-full min-h-[calc(100vh-4rem)] flex flex-col text-left space-y-8">
            <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                <div>
                    <h2 className="font-['Sora'] text-[32px] leading-10 font-bold text-[#00f0ff] mb-2 font-black">Course Management</h2>
                    <p className="text-[#b9cacb] max-w-3xl">
                        Compose learning pathways, upload video modules, and configure knowledge assessments.
                    </p>
                </div>
                {!isFormOpen && (
                    <button
                        onClick={handleOpenCreateForm}
                        className="bg-[#00f0ff] hover:bg-[#dbfcff] text-[#00363a] font-bold px-6 py-3 rounded-xl transition-all shadow-[0_0_15px_rgba(0,240,255,0.3)] flex items-center gap-2"
                    >
                        <Icon>add</Icon>
                        Create Course Path
                    </button>
                )}
            </header>

            {error && (
                <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-300 text-xs font-mono">
                    {error}
                </div>
            )}

            {isFormOpen ? (
                /* Enhanced Course Creation Screen */
                <form onSubmit={handleSaveCourse} className="glass-panel p-8 rounded-2xl space-y-6">
                    <div className="flex justify-between items-center pb-4 border-b border-white/10">
                        <h3 className="font-['Space_Grotesk'] text-xl font-bold text-white flex items-center gap-2">
                            <Icon className="text-[#00f0ff]">edit_note</Icon>
                            {editingCourseId ? 'Configure Academy Pathway' : 'Design New Academy Pathway'}
                        </h3>
                        <button
                            type="button"
                            onClick={() => setIsFormOpen(false)}
                            className="text-slate-500 hover:text-white"
                        >
                            <Icon>close</Icon>
                        </button>
                    </div>

                    {/* Metadata */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-mono text-[#b9cacb] uppercase tracking-wider mb-2">Course Title</label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00f0ff]"
                                    placeholder="e.g. Advanced Reentrancy Vectors"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-mono text-[#b9cacb] uppercase tracking-wider mb-2">Short Description</label>
                                <input
                                    type="text"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00f0ff]"
                                    placeholder="Brief outline summary"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-mono text-[#b9cacb] uppercase tracking-wider mb-2">Difficulty</label>
                                    <select
                                        value={difficulty}
                                        onChange={(e) => setDifficulty(e.target.value)}
                                        className="w-full bg-[#27283d] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00f0ff]"
                                    >
                                        <option value="Beginner">Beginner</option>
                                        <option value="Intermediate">Intermediate</option>
                                        <option value="Expert">Expert</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-mono text-[#b9cacb] uppercase tracking-wider mb-2">Est. Duration</label>
                                    <input
                                        type="text"
                                        value={duration}
                                        onChange={(e) => setDuration(e.target.value)}
                                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00f0ff]"
                                        placeholder="e.g. 5 hours"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-mono text-[#b9cacb] uppercase tracking-wider mb-2">Dashboard Icon</label>
                                <select
                                    value={icon}
                                    onChange={(e) => setIcon(e.target.value)}
                                    className="w-full bg-[#27283d] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00f0ff]"
                                >
                                    <option value="school">Academy Graduation Cap</option>
                                    <option value="token">Cryptocurrency Token Symbol</option>
                                    <option value="terminal">Command Terminal Code</option>
                                    <option value="security">Security Shield Emblem</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Chapters/Modules list */}
                    <div className="border-t border-white/10 pt-6 space-y-4">
                        <div className="flex justify-between items-center">
                            <h4 className="font-['Space_Grotesk'] text-base font-bold text-white uppercase tracking-wider">
                                Video Chapters & Modules
                            </h4>
                            <button
                                type="button"
                                onClick={handleAddChapterField}
                                className="bg-[#00f0ff]/10 hover:bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]/30 text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-mono"
                            >
                                <Icon className="!text-xs">add</Icon> Add Chapter
                            </button>
                        </div>

                        <div className="space-y-4">
                            {chapters.map((chapter, index) => (
                                <div key={index} className="p-4 bg-black/20 border border-white/5 rounded-xl space-y-3 relative">
                                    {chapters.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveChapterField(index)}
                                            className="absolute top-4 right-4 text-slate-500 hover:text-rose-400 bg-transparent border-none cursor-pointer"
                                        >
                                            <Icon className="!text-lg">delete</Icon>
                                        </button>
                                    )}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-[10px] font-mono text-slate-500 mb-1">Chapter Title</label>
                                            <input
                                                type="text"
                                                value={chapter.title}
                                                onChange={(e) => handleChapterChange(index, 'title', e.target.value)}
                                                className="w-full bg-black/40 border border-white/5 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                                                placeholder="e.g. 1. Reentrancy Concept"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-mono text-slate-500 mb-1">Video Stream URL (Embed Link)</label>
                                            <input
                                                type="text"
                                                value={chapter.videoUrl}
                                                onChange={(e) => handleChapterChange(index, 'videoUrl', e.target.value)}
                                                className="w-full bg-black/40 border border-white/5 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                                                placeholder="e.g. https://www.youtube.com/embed/..."
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-mono text-slate-500 mb-1">Chapter Documentation Text</label>
                                        <textarea
                                            value={chapter.text}
                                            onChange={(e) => handleChapterChange(index, 'text', e.target.value)}
                                            className="w-full bg-black/40 border border-white/5 rounded-lg px-3 py-2 text-xs text-[#b9cacb] h-20 focus:outline-none"
                                            placeholder="Write lesson text guide..."
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quiz Setup */}
                    <div className="border-t border-white/10 pt-6 space-y-4">
                        <h4 className="font-['Space_Grotesk'] text-base font-bold text-[#00f0ff] uppercase tracking-wider">
                            Interactive Quiz Assessment
                        </h4>
                        <div>
                            <label className="block text-xs font-mono text-[#b9cacb] mb-2">Evaluation Question</label>
                            <input
                                type="text"
                                value={quizQuestion}
                                onChange={(e) => setQuizQuestion(e.target.value)}
                                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00f0ff]"
                                placeholder="Write question to test user retention..."
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {quizOptions.map((opt, index) => (
                                <div key={index}>
                                    <label className="block text-[10px] font-mono text-slate-500 mb-1">Option Choice {index + 1}</label>
                                    <input
                                        type="text"
                                        value={opt}
                                        onChange={(e) => handleQuizOptionChange(index, e.target.value)}
                                        className="w-full bg-black/40 border border-white/5 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                                        placeholder={`Answer selection Choice ${index + 1}`}
                                        required
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="w-48">
                            <label className="block text-xs font-mono text-[#b9cacb] mb-1">Correct Answer Index</label>
                            <select
                                value={quizCorrectIndex}
                                onChange={(e) => setQuizCorrectIndex(e.target.value)}
                                className="w-full bg-[#27283d] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                            >
                                <option value="0">Option Choice 1</option>
                                <option value="1">Option Choice 2</option>
                                <option value="2">Option Choice 3</option>
                                <option value="3">Option Choice 4</option>
                            </select>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-4 pt-4 border-t border-white/10 justify-end">
                        <button
                            type="button"
                            onClick={() => setIsFormOpen(false)}
                            className="px-6 py-3 border border-white/10 rounded-xl text-sm text-white hover:bg-white/5 bg-transparent"
                        >
                            Discard
                        </button>
                        <button
                            type="submit"
                            className="bg-[#00f0ff] hover:bg-[#dbfcff] text-[#00363a] font-bold px-8 py-3 rounded-xl transition-all shadow-[0_0_15px_rgba(0,240,255,0.3)]"
                        >
                            Publish Path
                        </button>
                    </div>
                </form>
            ) : (
                /* Course Inventory List */
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {courses.map((course) => (
                        <div key={course.id} className="glass-panel p-6 rounded-2xl flex flex-col justify-between border-white/10 hover:border-[#00f0ff]/30 transition-all group">
                            <div className="space-y-4">
                                <div className="flex justify-between items-start">
                                    <div className="w-12 h-12 rounded-xl bg-[#00f0ff]/10 flex items-center justify-center border border-[#00f0ff]/20 text-[#00f0ff]">
                                        <Icon>{course.icon || 'school'}</Icon>
                                    </div>
                                    <span className="font-mono text-slate-500 text-[10px]">{course.duration}</span>
                                </div>

                                <div className="space-y-2">
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono border uppercase tracking-wider ${
                                        course.difficulty === 'Beginner'
                                            ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                                            : course.difficulty === 'Intermediate'
                                            ? 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                                            : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                                    }`}>
                                        {course.difficulty}
                                    </span>
                                    <h3 className="font-['Sora'] text-xl font-bold text-white group-hover:text-[#00f0ff] transition-colors">
                                        {course.title}
                                    </h3>
                                    <p className="text-[#b9cacb] text-xs line-clamp-2 leading-relaxed">{course.description}</p>
                                    <p className="text-[10px] font-mono text-slate-500 pt-2 flex items-center gap-1.5">
                                        <Icon className="!text-xs">library_books</Icon>
                                        {(course.chapters && course.chapters.length) || 0} Video Chapters & Lessons
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4 mt-6 pt-4 border-t border-white/5">
                                <button
                                    onClick={() => handleOpenEditForm(course)}
                                    className="w-1/2 bg-white/5 border border-white/5 hover:bg-white/10 text-white py-2 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                                >
                                    <Icon className="!text-sm">edit</Icon> Edit Content
                                </button>
                                <button
                                    onClick={() => handleDeleteCourse(course.id)}
                                    className="w-1/2 bg-rose-500/5 hover:bg-rose-500/10 text-rose-400 border border-rose-500/15 py-2 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                                >
                                    <Icon className="!text-sm">delete</Icon> Delete Path
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
