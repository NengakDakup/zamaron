import { useState } from 'react';
import { Link } from 'react-router-dom';

const CourseDetails = () => {
    const [openAccordion, setOpenAccordion] = useState(null);

    const toggleAccordion = (index) => {
        setOpenAccordion(openAccordion === index ? null : index);
    };

    return (
        <div className="min-h-screen flex flex-col bg-[#10131a] pt-16 text-[#e1e2eb] font-sans selection:bg-[#00f0ff]/30 text-base">
            <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-slate-950/80 shadow-[0_0_20px_rgba(0,240,255,0.08)] backdrop-blur-xl">
                <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between px-6 lg:px-12">
                    <div className="flex items-center gap-8">
                        <Link className="font-['Space_Grotesk'] text-xl font-black tracking-tight text-cyan-400" to="/learning-dashboard">
                            ZAMARON ACADEMY
                        </Link>
                        <div className="hidden items-center gap-6 md:flex">
                            <Link className="font-['Space_Grotesk'] text-sm text-slate-400 transition-colors hover:text-white" to="/learning-dashboard">Dashboard</Link>
                            <Link className="border-b-2 border-cyan-400 py-5 font-['Space_Grotesk'] text-sm text-cyan-400" to="/courses">Courses</Link>
                            <Link className="font-['Space_Grotesk'] text-sm text-slate-400 transition-colors hover:text-white" to="/certificate">Certifications</Link>
                            <Link className="font-['Space_Grotesk'] text-sm text-slate-400 transition-colors hover:text-white" to="/ai-mentor">Mentors</Link>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button aria-label="Notifications" className="rounded-full p-2 text-slate-400 transition-colors hover:bg-white/5 hover:text-white" type="button">
                            <span className="material-symbols-outlined">notifications</span>
                        </button>
                        <Link aria-label="Settings" className="rounded-full p-2 text-slate-400 transition-colors hover:bg-white/5 hover:text-white" to="/profile">
                            <span className="material-symbols-outlined">settings</span>
                        </Link>
                        <Link className="h-8 w-8 overflow-hidden rounded-full border border-cyan-400/50" to="/profile">
                            <img
                                alt="User profile"
                                className="h-full w-full object-cover"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD54sfDMWdY58VaEpZXVGs5km_VSKdJ4La0dR2WPnWWCgZ631FEdPLHpiNe_WsrC17YR75HUwR9fYyDYrz3hVh9Q4gVUk1Y_RpyVStz3PkHX4GBofs5XyQvk-9mtplgZ42Dn_7NWQAMeKtrr7ZgRU7o2xI6RRhyRaBYbKPtjOXFzvZ_pX1w3APr4rtshmQapl4Zi0EJVB2zmynhNwEOrMSFDSzd-HggdJeIjaFfvQcniA3uyp5IoO8qpNb2WPd4h14jin92xGvoAyom"
                            />
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Main Container */}
            <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-8 px-4 pb-16 pt-8 sm:px-6 sm:pt-10 lg:flex-row lg:px-12 lg:pb-20 lg:pt-12">

                {/* Left Column (Main Content) - w-3/4 */}
                <main className="flex-1 w-full lg:w-3/4 flex flex-col gap-6">

                    {/* Hero Card */}
                    <section className="relative rounded-xl p-8 lg:p-10 border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden transition-all duration-300 hover:brightness-110 hover:border-white/20 group">
                        {/* Subtle Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-r from-[#00f0ff]/10 to-transparent pointer-events-none" />

                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-6">
                                <span className="px-3 py-1.5 rounded bg-[#93000a]/30 text-[#ffb4ab] border border-[#ffb4ab]/20 font-mono text-sm flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-[#ffb4ab] shadow-[0_0_8px_#ffb4ab]"></span> Advanced Level
                                </span>
                                <span className="px-3 py-1.5 rounded bg-[#272a31] text-[#b9cacb] border border-white/5 font-mono text-sm flex items-center gap-1.5">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    12 Weeks
                                </span>
                            </div>

                            <h1 className="text-5xl font-bold text-white mb-5 tracking-tight leading-tight">
                                Advanced Smart Contract<br className="hidden lg:block" /> Security
                            </h1>

                            <p className="text-[#b9cacb] text-lg mb-8 max-w-2xl leading-relaxed">
                                Master the complexities of decentralized protocol defense. Learn to identify, exploit, and patch critical vulnerabilities in complex Solidity architectures before they reach the mainnet.
                            </p>

                            <div className="flex flex-wrap gap-4 items-center">
                                <button className="bg-[#00f0ff] text-[#002022] shadow-[0_0_15px_rgba(0,240,255,0.4)] font-bold text-lg px-8 py-3 rounded-lg flex items-center gap-2 transition-all duration-300 hover:bg-[#00f0ff] hover:shadow-[0_0_25px_rgba(0,240,255,0.6)] hover:-translate-y-[2px]">
                                    Enroll in Module
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </button>
                                <button className="px-6 py-3 rounded-lg border border-white/10 bg-[#1d2026]/50 text-white hover:bg-white/10 hover:border-white/30 transition-all duration-300 font-mono text-sm flex items-center gap-2">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                    </svg>
                                    Syllabus PDF
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Technical Prerequisites Card */}
                    <section className="rounded-xl p-8 border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-300 hover:brightness-110 hover:border-white/20">
                        <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-2">
                            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            Technical Prerequisites
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-sm text-[#b9cacb]">
                            {[
                                "Proficiency in Solidity (v0.8+)",
                                "Understanding of EVM architecture",
                                "Experience with Hardhat or Foundry",
                                "Basic knowledge of common attack vectors (Reentrancy, etc.)"
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-3 p-4 rounded bg-[#1d2026]/80 border border-white/5 hover:bg-[#1d2026] hover:border-white/10 transition-colors">
                                    <svg className="w-5 h-5 text-[#00f0ff] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Syllabus Accordion Card */}
                    <section className="rounded-xl p-8 border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-300 hover:brightness-110 hover:border-white/20">
                        <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-2">
                            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                            </svg>
                            Course Syllabus
                        </h2>

                        <div className="flex flex-col gap-3">
                            {/* Module 1 */}
                            <div className="border border-white/10 rounded-lg overflow-hidden bg-[#1d2026]/60 hover:bg-[#1d2026]/80 transition-colors">
                                <button
                                    className="w-full px-5 py-4 flex justify-between items-center text-left hover:bg-white/5 transition-colors"
                                    onClick={() => toggleAccordion(1)}
                                >
                                    <div className="flex items-center gap-4">
                                        <span className="font-mono text-sm text-[#00f0ff] bg-[#00f0ff]/10 px-2 py-1 rounded border border-[#00f0ff]/20">M01</span>
                                        <span className="text-lg font-semibold text-white">EVM Fundamentals & Storage Layout</span>
                                    </div>
                                    <svg className={`w-6 h-6 text-[#849495] transition-transform duration-300 ${openAccordion === 1 ? 'rotate-180 text-white' : 'hover:text-white'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                <div
                                    className={`overflow-hidden transition-all duration-300 ${openAccordion === 1 ? 'max-h-[500px] border-t border-white/5' : 'max-h-0'}`}
                                >
                                    <div className="px-5 py-5 bg-[#10131a]/50 text-[#b9cacb] font-mono text-sm space-y-3">
                                        <p className="flex items-center gap-3 hover:text-white transition-colors"><span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff]"></span> Deep dive into EVM opcodes</p>
                                        <p className="flex items-center gap-3 hover:text-white transition-colors"><span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff]"></span> Storage slot manipulation and collision vectors</p>
                                        <p className="flex items-center gap-3 hover:text-white transition-colors"><span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff]"></span> Memory vs. Calldata optimization risks</p>
                                    </div>
                                </div>
                            </div>

                            {/* Module 2 */}
                            <div className="border border-white/10 rounded-lg overflow-hidden bg-[#1d2026]/60 hover:bg-[#1d2026]/80 transition-colors">
                                <button
                                    className="w-full px-5 py-4 flex justify-between items-center text-left hover:bg-white/5 transition-colors"
                                    onClick={() => toggleAccordion(2)}
                                >
                                    <div className="flex items-center gap-4">
                                        <span className="font-mono text-sm text-[#00f0ff] bg-[#00f0ff]/10 px-2 py-1 rounded border border-[#00f0ff]/20">M02</span>
                                        <span className="text-lg font-semibold text-white">Advanced Reentrancy Patterns</span>
                                    </div>
                                    <svg className={`w-6 h-6 text-[#849495] transition-transform duration-300 ${openAccordion === 2 ? 'rotate-180 text-white' : 'hover:text-white'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                <div
                                    className={`overflow-hidden transition-all duration-300 ${openAccordion === 2 ? 'max-h-[500px] border-t border-white/5' : 'max-h-0'}`}
                                >
                                    <div className="px-5 py-5 bg-[#10131a]/50 text-[#b9cacb] font-mono text-sm space-y-3">
                                        <p className="flex items-center gap-3 hover:text-white transition-colors"><span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff]"></span> Cross-contract reentrancy</p>
                                        <p className="flex items-center gap-3 hover:text-white transition-colors"><span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff]"></span> Read-only reentrancy vulnerabilities</p>
                                        <p className="flex items-center gap-3 hover:text-white transition-colors"><span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff]"></span> Reentrancy guard bypass techniques</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </main>

                {/* Right Sidebar (w-1/4) */}
                <aside className="hidden lg:flex w-1/4 flex-col gap-6 relative">
                    <div className="rounded-xl p-6 border border-white/10 bg-white/5 backdrop-blur-xl sticky top-28 transition-all duration-300 hover:brightness-110 hover:border-white/20">
                        <h3 className="text-xl font-semibold text-white mb-5">Course Overview</h3>

                        <div className="space-y-4 font-mono text-sm">
                            <div className="flex justify-between items-center border-b border-white/5 pb-3">
                                <span className="text-[#b9cacb]">Format</span>
                                <span className="text-white">Self-Paced</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-white/5 pb-3">
                                <span className="text-[#b9cacb]">Modules</span>
                                <span className="text-white">12</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-white/5 pb-3">
                                <span className="text-[#b9cacb]">Quizzes</span>
                                <span className="text-white">8</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-white/5 pb-3">
                                <span className="text-[#b9cacb]">Certificate</span>
                                <span className="text-white">On-Chain NFT</span>
                            </div>
                        </div>

                        <div className="mt-8">
                            <div className="flex justify-between font-mono text-sm mb-3">
                                <span className="text-[#b9cacb]">Your Cohort Fill</span>
                                <span className="text-[#00f0ff] font-bold">85%</span>
                            </div>
                            <div className="w-full bg-[#1d2026] rounded-full h-2 overflow-hidden border border-white/5">
                                <div className="bg-[#00f0ff] h-2 rounded-full shadow-[0_0_10px_#00f0ff]" style={{ width: '85%' }}></div>
                            </div>
                            <p className="text-xs text-[#849495] mt-3 text-center">Only 15 spots remaining</p>
                        </div>
                    </div>
                </aside>

            </div>

            {/* Footer */}
            <footer className="mt-auto border-t border-white/5 bg-[#0b0e14]/90 backdrop-blur-md hover:bg-[#0b0e14] transition-colors">
                <div className="flex flex-col md:flex-row justify-between items-center px-6 lg:px-12 py-8 w-full max-w-[1280px] mx-auto gap-4">
                    <div className="text-2xl font-bold text-white hover:text-[#00f0ff] transition-colors cursor-pointer">
                        Zamaron
                    </div>
                    <div className="font-mono text-sm text-[#849495]">
                        © 2024 Zamaron Protocol. Encrypted by Neural Glass.
                    </div>
                    <div className="flex gap-6 font-mono text-sm">
                        <a className="text-[#849495] hover:text-white transition-colors" href="#">Whitepaper</a>
                        <a className="text-[#849495] hover:text-white transition-colors" href="#">Audit</a>
                        <a className="text-[#849495] hover:text-white transition-colors" href="#">Privacy</a>
                        <a className="text-[#849495] hover:text-white transition-colors" href="#">Terms</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default CourseDetails;
