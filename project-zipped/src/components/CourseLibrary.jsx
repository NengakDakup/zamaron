import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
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

const DEFAULT_COURSES = [
    {
        id: '1',
        title: 'DeFi Architecture 101',
        description: 'Comprehensive guide to liquidity pools, automated market makers (AMMs), and yield protocols.',
        difficulty: 'Beginner',
        duration: '4 hours',
        icon: 'token',
        chapters: [
            {
                title: 'Introduction to Constant Product Market Makers',
                videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                text: 'Automated Market Makers (AMMs) replace traditional order books with pooled liquidity assets. The Uniswap constant product formula x * y = k ensures trade availability regardless of order size.'
            },
            {
                title: 'Liquidity Pools and Fee Generation',
                videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                text: 'Liquidity Providers (LPs) deposit pairs of tokens in equal values. In exchange, they receive LP tokens representing their pool share and earn a percentage of transaction fees.'
            }
        ],
        quiz: {
            question: 'Which formula describes the constant product market maker algorithm utilized by Uniswap V2?',
            options: [
                'x + y = k',
                'x * y = k',
                'x^2 + y^2 = k',
                'x / y = k'
            ],
            correctIndex: 1
        }
    },
    {
        id: '2',
        title: 'Advanced Smart Contract Security',
        description: 'Deep dive into Solidity vulnerability patterns, reentrancy attacks, flash loan exploits, and mitigation.',
        difficulty: 'Expert',
        duration: '8 hours',
        icon: 'terminal',
        chapters: [
            {
                title: 'Understanding Reentrancy exploits',
                videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                text: 'Reentrancy occurs when a smart contract sends funds to an untrusted contract BEFORE updating its state balance record, permitting recursive transfer loops.'
            },
            {
                title: 'Flash Loan Oracles Manipulation',
                videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                text: 'Flash loans allow borrowing millions in assets with zero collateral, provided the loan is repaid in the same block. Attackers leverage this to manipulate thin price oracles.'
            }
        ],
        quiz: {
            question: 'What is the recommended design pattern to prevent reentrancy attacks in Solidity?',
            options: [
                'Flash Loan arbitrage guards',
                'Checks-Effects-Interactions pattern',
                'Proxy contract upgrading',
                'Fallback function redirection'
            ],
            correctIndex: 1
        }
    }
];

export default function CourseLibrary() {
    const { isAdmin } = useOutletContext();
    const [courses, setCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [activeFilter, setActiveFilter] = useState('All');
    const [activeChapterIndex, setActiveChapterIndex] = useState(0);

    // Quiz taking state
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [quizSubmitted, setQuizSubmitted] = useState(false);
    const [quizPassed, setQuizPassed] = useState(false);
    const [showCertificate, setShowCertificate] = useState(false);

    useEffect(() => {
        // Attempt to fetch from Backend API
        apiFetch('/api/v1/courses')
            .then(res => {
                if (!res.ok) throw new Error('Network failure');
                return res.json();
            })
            .then(data => {
                if (Array.isArray(data)) {
                    setCourses(data);
                } else {
                    throw new Error('Invalid format');
                }
            })
            .catch(() => {
                // Fallback to localStorage
                const stored = localStorage.getItem('courses');
                if (stored) {
                    try {
                        setCourses(JSON.parse(stored));
                    } catch (e) {
                        setCourses(DEFAULT_COURSES);
                    }
                } else {
                    localStorage.setItem('courses', JSON.stringify(DEFAULT_COURSES));
                    setCourses(DEFAULT_COURSES);
                }
            });
    }, []);

    // Refresh course catalog in real-time when returning to library
    const refreshCatalog = () => {
        apiFetch('/api/v1/courses')
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) setCourses(data);
            })
            .catch(() => {
                const stored = localStorage.getItem('courses');
                if (stored) {
                    try {
                        setCourses(JSON.parse(stored));
                    } catch (e) {
                        // ignore
                    }
                }
            });
    };

    const handleSelectCourse = (course) => {
        setSelectedCourse(course);
        setActiveChapterIndex(0);
        setSelectedAnswer(null);
        setQuizSubmitted(false);
        setQuizPassed(false);
        setShowCertificate(false);
    };

    const handleAnswerQuiz = () => {
        if (selectedAnswer === null) return;
        setQuizSubmitted(true);
        if (selectedAnswer === selectedCourse.quiz.correctIndex) {
            setQuizPassed(true);

            // Increment user completed courses stats
            const storedUsers = localStorage.getItem('admin_users');
            if (storedUsers) {
                const users = JSON.parse(storedUsers);
                // Assume first user (Elena Vance) is active for simplicity
                const updated = users.map((u, i) => i === 0 ? { ...u, completedCourses: u.completedCourses + 1 } : u);
                localStorage.setItem('admin_users', JSON.stringify(updated));
            }
        } else {
            setQuizPassed(false);
        }
    };

    const filteredCourses = activeFilter === 'All'
        ? courses
        : courses.filter(c => c.difficulty === activeFilter);

    const activeChapter = selectedCourse?.chapters?.[activeChapterIndex];

    return (
        <div className="p-8 max-w-[1280px] mx-auto w-full min-h-[calc(100vh-4rem)] flex flex-col text-left">
            {selectedCourse ? (
                // Detailed Multi-Chapter Player
                <div className="space-y-6">
                    <button
                        onClick={() => {
                            setSelectedCourse(null);
                            refreshCatalog();
                        }}
                        className="flex items-center gap-2 text-[#00f0ff] hover:underline font-mono text-sm mb-4"
                    >
                        <Icon>arrow_back</Icon> Back to Hub
                    </button>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Main Media & Text Panel */}
                        <div className="lg:col-span-8 space-y-6">
                            <div className="glass-panel p-6 rounded-2xl relative overflow-hidden space-y-4">
                                <h3 className="font-['Sora'] text-2xl font-bold text-white">
                                    {activeChapter ? activeChapter.title : selectedCourse.title}
                                </h3>

                                {/* Video Player Frame */}
                                {activeChapter?.videoUrl && (
                                    <div className="aspect-video w-full rounded-xl overflow-hidden border border-white/10 bg-black/80 relative">
                                        <iframe
                                            title="Chapter Video Player"
                                            src={activeChapter.videoUrl}
                                            className="w-full h-full"
                                            allowFullScreen
                                        />
                                    </div>
                                )}

                                <p className="text-[#b9cacb] leading-relaxed whitespace-pre-wrap text-sm pt-2">
                                    {activeChapter ? activeChapter.text : selectedCourse.content}
                                </p>
                            </div>

                            {/* Assessment Quiz Trigger */}
                            {selectedCourse.quiz && activeChapterIndex === (selectedCourse.chapters?.length || 1) - 1 && (
                                <div className="glass-panel p-6 rounded-2xl border-[#00f0ff]/20 space-y-6">
                                    <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white flex items-center gap-2">
                                        <Icon className="text-[#00f0ff]">quiz</Icon>
                                        Assessment Quiz
                                    </h3>
                                    <p className="text-[#b9cacb] text-sm font-mono">{selectedCourse.quiz.question}</p>

                                    <div className="space-y-3">
                                        {selectedCourse.quiz.options.map((option, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => !quizSubmitted && setSelectedAnswer(idx)}
                                                className={`w-full text-left p-4 rounded-xl border font-mono text-sm transition-all flex items-center justify-between ${
                                                    selectedAnswer === idx
                                                        ? 'bg-[#00f0ff]/10 border-[#00f0ff] text-[#00f0ff]'
                                                        : 'bg-black/20 border-white/5 text-[#b9cacb] hover:bg-white/5'
                                                }`}
                                                disabled={quizSubmitted}
                                            >
                                                <span>{option}</span>
                                                {selectedAnswer === idx && <Icon className="!text-sm">check_circle</Icon>}
                                            </button>
                                        ))}
                                    </div>

                                    {!quizSubmitted ? (
                                        <button
                                            onClick={handleAnswerQuiz}
                                            disabled={selectedAnswer === null}
                                            className="bg-[#00f0ff] hover:bg-[#dbfcff] text-[#00363a] font-bold px-6 py-3 rounded-xl disabled:opacity-50 transition-all shadow-[0_0_15px_rgba(0,240,255,0.2)]"
                                        >
                                            Submit Quiz Answer
                                        </button>
                                    ) : (
                                        <div className="space-y-4">
                                            <div className={`p-4 rounded-xl border ${
                                                quizPassed
                                                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                                                    : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                                            } flex items-center gap-3`}>
                                                <Icon className="!text-3xl">
                                                    {quizPassed ? 'verified' : 'cancel'}
                                                </Icon>
                                                <div>
                                                    <p className="font-['Space_Grotesk'] font-bold text-sm">
                                                        {quizPassed ? 'Congratulations! Quiz Passed' : 'Incorrect Answer'}
                                                    </p>
                                                    <p className="text-xs opacity-90">
                                                        {quizPassed
                                                            ? 'You have successfully passed the module assessment.'
                                                            : 'Please review the chapters and try again.'}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex gap-4">
                                                {!quizPassed && (
                                                    <button
                                                        onClick={() => {
                                                            setSelectedAnswer(null);
                                                            setQuizSubmitted(false);
                                                        }}
                                                        className="bg-white/5 hover:bg-white/10 text-white font-mono text-sm px-6 py-3 rounded-xl border border-white/10"
                                                    >
                                                        Retry Quiz
                                                    </button>
                                                )}
                                                {quizPassed && (
                                                    <button
                                                        onClick={() => setShowCertificate(true)}
                                                        className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                                                    >
                                                        Claim Completion Certificate
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Chapters Outline Sidebar */}
                        <div className="lg:col-span-4 space-y-4">
                            <div className="glass-panel p-6 rounded-2xl space-y-4 border-white/10">
                                <h4 className="font-['Space_Grotesk'] text-sm font-bold text-white uppercase tracking-wider">
                                    Course Modules
                                </h4>

                                <div className="space-y-2 font-mono text-xs">
                                    {selectedCourse.chapters && selectedCourse.chapters.map((chapter, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => {
                                                setActiveChapterIndex(idx);
                                                setSelectedAnswer(null);
                                                setQuizSubmitted(false);
                                            }}
                                            className={`w-full text-left p-3 rounded-xl border flex items-center justify-between transition-all ${
                                                activeChapterIndex === idx
                                                    ? 'bg-[#00f0ff]/10 border-[#00f0ff] text-[#00f0ff]'
                                                    : 'bg-black/20 border-white/5 text-[#b9cacb] hover:bg-white/5'
                                            }`}
                                        >
                                            <span className="truncate">{chapter.title}</span>
                                            {activeChapterIndex > idx ? (
                                                <Icon className="text-emerald-400 !text-sm">task_alt</Icon>
                                            ) : (
                                                <Icon className="!text-sm">play_circle</Icon>
                                            )}
                                        </button>
                                    ))}
                                    {(!selectedCourse.chapters || selectedCourse.chapters.length === 0) && (
                                        <p className="text-slate-500 text-center py-4">No separate chapters available.</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Certificate Modal */}
                    {showCertificate && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                            <div className="bg-[#111225] border-2 border-[#00f0ff] p-8 rounded-2xl max-w-lg w-full text-center relative overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.3)]">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-3xl rounded-full"></div>
                                <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#00f0ff]/10 blur-3xl rounded-full"></div>

                                <div className="flex justify-end">
                                    <button onClick={() => setShowCertificate(false)} className="text-slate-500 hover:text-white">
                                        <Icon>close</Icon>
                                    </button>
                                </div>

                                <div className="space-y-6">
                                    <div className="flex justify-center">
                                        <div className="w-16 h-16 rounded-full bg-[#00f0ff]/10 flex items-center justify-center border border-[#00f0ff]/30 text-[#00f0ff]">
                                            <Icon className="!text-3xl">workspace_premium</Icon>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <h3 className="font-['Space_Grotesk'] text-2xl font-bold tracking-tight text-white">
                                            Verification Certificate
                                        </h3>
                                        <p className="font-mono text-xs text-[#00dbe9] tracking-widest uppercase">
                                            Zamaron Security Academy
                                        </p>
                                    </div>

                                    <div className="border-y border-white/10 py-6 space-y-2">
                                        <p className="text-xs text-[#b9cacb]">This certifies that the user has successfully completed:</p>
                                        <p className="font-['Sora'] text-lg font-bold text-white">{selectedCourse.title}</p>
                                        <p className="font-mono text-[10px] text-slate-500">Hash ID: {Math.random().toString(16).substring(2, 10).toUpperCase()}-VERIFY</p>
                                    </div>

                                    <button
                                        onClick={() => window.print()}
                                        className="bg-white text-black hover:bg-slate-200 font-bold px-6 py-2.5 rounded-xl transition-all text-sm"
                                    >
                                        Print Certificate
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            ) : (
                // Library Overview View
                <div className="space-y-8">
                    <header>
                        <h2 className="font-['Sora'] text-[32px] leading-10 font-bold text-[#00f0ff] mb-2">Learning Hub</h2>
                        <p className="text-[#b9cacb] max-w-2xl">
                            Navigate blockchain security paths and build verification skills. Access lessons on smart contract structures, auditing concepts, and transaction scam patterns.
                        </p>
                    </header>

                    {/* Filter Tabs */}
                    <div className="flex bg-[#27283d]/40 border border-white/10 rounded-xl p-1 w-fit">
                        {['All', 'Beginner', 'Intermediate', 'Expert'].map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`px-4 py-1.5 rounded-lg font-mono text-xs transition-all ${
                                    activeFilter === filter
                                        ? 'bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]/30 shadow-sm'
                                        : 'text-[#b9cacb] hover:text-white border border-transparent'
                                }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>

                    {/* Courses Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredCourses.map((course) => (
                            <article
                                key={course.id}
                                onClick={() => handleSelectCourse(course)}
                                className="glass-panel p-6 rounded-2xl flex flex-col justify-between hover:shadow-[0_0_25px_rgba(0,240,255,0.15)] hover:border-[#00f0ff]/30 cursor-pointer group transition-all duration-300"
                            >
                                <div className="space-y-4">
                                    <div className="flex justify-between items-start">
                                        <div className="w-12 h-12 rounded-xl bg-[#00f0ff]/10 flex items-center justify-center border border-[#00f0ff]/20 text-[#00f0ff]">
                                            <Icon>{course.icon || 'school'}</Icon>
                                        </div>
                                        <span className="text-[10px] font-mono text-slate-500">{course.duration}</span>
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
                                        <h3 className="font-['Sora'] text-xl font-bold text-white group-hover:text-[#00f0ff] transition-colors leading-tight">
                                            {course.title}
                                        </h3>
                                        <p className="text-[#b9cacb] text-sm line-clamp-3 leading-relaxed">{course.description}</p>
                                        <p className="text-[10px] font-mono text-slate-500 pt-2 flex items-center gap-1.5">
                                            <Icon className="!text-xs">library_books</Icon>
                                            {(course.chapters && course.chapters.length) || 0} Modules
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center text-xs font-mono text-[#00f0ff]">
                                    <span>Learn Module</span>
                                    <Icon className="group-hover:translate-x-1 transition-transform">arrow_forward</Icon>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
