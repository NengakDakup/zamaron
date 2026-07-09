import { Link } from 'react-router-dom';

const LearningDashboard = ({ embedded = false }) => {
    return (
        <div className="bg-[#111225] text-[#e1e0fb] font-['Manrope'] text-[16px] leading-[1.6] selection:bg-[#00f0ff] selection:text-[#006970] min-h-screen flex flex-col md:flex-row antialiased">

            {/* TopNavBar (Mobile Only) */}
            {!embedded && <nav className="md:hidden fixed top-0 w-full z-50 flex justify-between items-center px-8 h-20 bg-slate-950/40 backdrop-blur-xl border-b border-white/10 shadow-[0_0_20px_rgba(0,240,255,0.1)]">
                <div className="text-2xl font-bold text-cyan-400 uppercase font-['Space_Grotesk'] tracking-tight">Zamaron</div>
                <div className="flex items-center gap-4">
                    <button className="text-slate-400 hover:text-white transition-colors">
                        <span className="material-symbols-outlined">notifications</span>
                    </button>
                    <button className="text-slate-400 hover:text-white transition-colors">
                        <span className="material-symbols-outlined">account_balance_wallet</span>
                    </button>
                    <img
                        alt="User profile"
                        className="w-8 h-8 rounded-full border border-cyan-400 object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuD54sfDMWdY58VaEpZXVGs5km_VSKdJ4La0dR2WPnWWCgZ631FEdPLHpiNe_WsrC17YR75HUwR9fYyDYrz3hVh9Q4gVUk1Y_RpyVStz3PkHX4GBofs5XyQvk-9mtplgZ42Dn_7NWQAMeKtrr7ZgRU7o2xI6RRhyRaBYbKPtjOXFzvZ_pX1w3APr4rtshmQapl4Zi0EJVB2zmynhNwEOrMSFDSzd-HggdJeIjaFfvQcniA3uyp5IoO8qpNb2WPd4h14jin92xGvoAyom"
                    />
                </div>
            </nav>}

            {/* SideNavBar (Desktop) */}
            {!embedded && <aside className="hidden md:flex flex-col fixed left-0 top-0 h-screen w-64 border-r border-white/5 shadow-2xl bg-slate-950/60 backdrop-blur-2xl z-40 py-8">
                <div className="px-6 mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-lg bg-[#27283d] border border-[#849495]/30 flex items-center justify-center neon-border">
                            <span className="material-symbols-outlined text-[#7df4ff]">security</span>
                        </div>
                        <div>
                            <h2 className="text-cyan-400 font-black font-['Space_Grotesk'] text-lg leading-tight">Zamaron Academy</h2>
                            <p className="font-['Space_Grotesk'] text-[9px] font-semibold tracking-widest text-[#b9cacb] opacity-70 uppercase mt-1">Elite Crypto Learning</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    <Link className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/5 font-['Space_Grotesk'] transition-all duration-300" to="/dashboard">
                        <span className="material-symbols-outlined">dashboard</span>
                        Dashboard
                    </Link>
                    <Link className="flex items-center gap-3 px-4 py-3 rounded-lg bg-cyan-500/10 text-cyan-400 border-r-4 border-cyan-400 font-['Space_Grotesk'] transition-transform translate-x-1" to="/courses">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
                        All Courses
                    </Link>
                    <Link className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/5 font-['Space_Grotesk'] transition-all duration-300" to="/certificate">
                        <span className="material-symbols-outlined">verified</span>
                        Certifications
                    </Link>
                    <Link className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/5 font-['Space_Grotesk'] transition-all duration-300" to="/ai-mentor">
                        <span className="material-symbols-outlined">groups</span>
                        Mentors
                    </Link>
                    <Link className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/5 font-['Space_Grotesk'] transition-all duration-300" to="/profile">
                        <span className="material-symbols-outlined">settings</span>
                        Settings
                    </Link>
                </nav>

                <div className="px-4 mt-auto space-y-4">
                    <button className="w-full py-3 rounded-lg text-[#7df4ff] font-['Space_Grotesk'] text-[12px] font-semibold tracking-[0.1em] uppercase hover:bg-[#7df4ff]/10 transition-colors neon-border">
                        Upgrade to Pro
                    </button>
                    <div className="space-y-1">
                        <Link className="flex items-center gap-3 px-4 py-2 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/5 font-['Space_Grotesk'] text-sm transition-all duration-300" to="/support">
                            <span className="material-symbols-outlined text-sm">help</span>
                            Support
                        </Link>
                        <Link className="flex items-center gap-3 px-4 py-2 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/5 font-['Space_Grotesk'] text-sm transition-all duration-300" to="/login">
                            <span className="material-symbols-outlined text-sm">logout</span>
                            Sign Out
                        </Link>
                    </div>
                </div>
            </aside>}

            {/* Main Content Canvas */}
            <main className={`flex-1 w-full overflow-y-auto px-4 md:px-8 relative z-10 ${embedded ? 'min-h-[calc(100vh-4rem)] py-8' : 'h-screen pt-24 pb-24 md:ml-64 md:w-[calc(100%-16rem)] md:pt-8 md:pb-8'}`}>

                {/* Header Section */}
                <header className="max-w-6xl mx-auto mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="font-['Space_Grotesk'] text-[32px] md:text-[48px] font-bold tracking-[-0.02em] leading-[1.1] text-[#e1e0fb] mb-2">
                            Continue Learning, <span className="text-[#7df4ff] holographic-glow">Alex</span>
                        </h1>
                        <p className="text-[#b9cacb]">Your journey to mastering the digital frontier continues.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 items-center">
                        <div className="relative glass-panel rounded-full overflow-hidden flex items-center px-4 py-2 w-full sm:w-64 focus-within:ring-1 focus-within:ring-[#7df4ff] focus-within:shadow-[0_0_15px_rgba(125,244,255,0.3)] transition-all">
                            <span className="material-symbols-outlined text-[#849495] mr-2">search</span>
                            <input
                                className="bg-transparent border-none outline-none text-[#e1e0fb] text-sm w-full placeholder:text-[#849495] focus:ring-0"
                                placeholder="Search knowledge base..."
                                type="text"
                            />
                        </div>
                        <button className="glass-panel rounded-full p-2 items-center justify-center flex text-[#e1e0fb] hover:text-[#7df4ff] transition-colors">
                            <span className="material-symbols-outlined">tune</span>
                        </button>
                    </div>
                </header>

                <div className="max-w-6xl mx-auto space-y-12">

                    {/* Filters */}
                    <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
                        <button className="px-5 py-2 rounded-full border border-[#7df4ff] text-[#7df4ff] bg-[#7df4ff]/10 font-['Space_Grotesk'] text-[12px] font-semibold tracking-[0.1em] uppercase shadow-[0_0_10px_rgba(125,244,255,0.2)] whitespace-nowrap">All</button>
                        <button className="px-5 py-2 rounded-full border border-[#849495]/30 text-[#b9cacb] hover:text-[#e1e0fb] hover:border-[#849495]/60 glass-panel font-['Space_Grotesk'] text-[12px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap transition-colors">Beginner</button>
                        <button className="px-5 py-2 rounded-full border border-[#849495]/30 text-[#b9cacb] hover:text-[#e1e0fb] hover:border-[#849495]/60 glass-panel font-['Space_Grotesk'] text-[12px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap transition-colors">Advanced</button>
                        <button className="px-5 py-2 rounded-full border border-[#849495]/30 text-[#b9cacb] hover:text-[#e1e0fb] hover:border-[#849495]/60 glass-panel font-['Space_Grotesk'] text-[12px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap transition-colors">Auditing</button>
                    </div>

                    {/* Featured Course Hero */}
                    {/* Added !border-l-4 !border-l-[#ecb2ff] to override .glass-panel border shorthand */}
                    <section className="glass-panel rounded-xl overflow-hidden relative !border-l-4 !border-l-[#ecb2ff]">
                        <div className="p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center justify-between relative z-10">
                            <div className="flex-1 space-y-6">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#ecb2ff] text-[#ecb2ff] bg-[#ecb2ff]/10 font-['Space_Grotesk'] text-[12px] font-semibold tracking-[0.1em] uppercase">
                                    <span className="material-symbols-outlined text-[14px]">local_fire_department</span>
                                    In Progress
                                </div>
                                <h2 className="font-['Space_Grotesk'] text-[32px] leading-[1.2] tracking-[-0.01em] font-semibold text-[#e1e0fb]">
                                    Mastering DeFi Security: The Audit Blueprint
                                </h2>
                                <p className="text-[#b9cacb] max-w-xl">
                                    Dive deep into smart contract vulnerabilities. Learn to identify and exploit reentrancy, flash loan attacks, and precision issues before they go live.
                                </p>
                                <div className="flex flex-col sm:flex-row sm:items-center gap-6 pt-4">
                                    <Link to="/courses/1" className="px-6 py-3 rounded-lg border border-[#7df4ff] text-[#7df4ff] bg-[#7df4ff]/10 hover:bg-[#7df4ff]/20 font-['Space_Grotesk'] text-[12px] font-semibold tracking-[0.1em] uppercase transition-all shadow-[0_0_15px_rgba(125,244,255,0.2)] flex items-center justify-center gap-2">
                                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                                        Resume Lesson
                                    </Link>
                                    <div className="flex-1 w-full max-w-[200px]">
                                        <div className="flex justify-between text-xs text-[#b9cacb] mb-1 font-['Space_Grotesk'] font-semibold tracking-[0.1em] uppercase">
                                            <span>Progress</span>
                                            <span className="text-[#ecb2ff]">64%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-[#323348] rounded-full overflow-hidden">
                                            <div className="h-full bg-[#ecb2ff] rounded-full shadow-[0_0_8px_rgba(236,178,255,0.8)]" style={{ width: "64%" }}></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Giant, perfectly centered lock icon with tight blur blob */}
                            <div className="w-48 h-48 md:w-80 md:h-80 relative flex-shrink-0 flex justify-center items-center md:mr-8">
                                {/* Tightly centered blur blob directly behind the lock */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 md:w-64 md:h-64 bg-[#ecb2ff]/20 blur-[60px] rounded-full"></div>
                                {/* Enlarged lock icon */}
                                <span
                                    className="material-symbols-outlined text-[160px] md:text-[240px] text-[#ecb2ff] opacity-90 relative z-10 flex items-center justify-center leading-none"
                                    style={{ filter: "drop-shadow(0 0 20px rgba(236,178,255,0.4))", fontVariationSettings: "'FILL' 1", fontSize: "180px" }}
                                >
                                    lock_person
                                </span>
                            </div>
                        </div>
                    </section>

                    {/* Course Library Grid */}
                    <section>
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-['Space_Grotesk'] text-[24px] leading-[1.2] tracking-[0.05em] font-medium text-[#e1e0fb] flex items-center gap-2">
                                <span className="material-symbols-outlined text-[#7df4ff]">library_books</span>
                                Course Library
                            </h3>
                            <button className="text-[#7df4ff] font-['Space_Grotesk'] text-[12px] font-semibold tracking-[0.1em] uppercase hover:underline hover:text-[#00dbe9] transition-colors">
                                View All
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                            {/* Card 1 (Hover effect removed as requested) */}
                            <article className="glass-panel rounded-xl overflow-hidden flex flex-col transition-colors duration-300">
                                <div className="h-48 relative overflow-hidden bg-[#0b0c1f]">
                                    <div
                                        className="absolute inset-0 bg-cover bg-center opacity-50"
                                        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB5pHoWDoP0zLrvVcU6iLL2zp6odTioSUgneyRnxvJ_56jDUhH68Q6b1N74ZaRDb7PYIxzia6IBaZ7Fk_KEB78efp-zAUb88aQbn0sSmUzH6GL80uysC4w7FWm_ExJUilGljRjBsGSAMW2laXWnKPT6eatgxHJ7J94GJ7oyLUZz5evtSCkM-ODrKd0cP8rBWo_1pBLwhA03LSWu3cKFilhC3_ca8Mnd_q2B1_UOM7g53oOZwinvoGXlT30g_fyAzzzPisBn1UJWSz7K')" }}
                                    ></div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#111225] to-transparent"></div>
                                    <div className="absolute top-4 left-4">
                                        <span className="px-2 py-1 rounded bg-[#111225]/80 border border-[#849495]/30 text-[#e1e0fb] font-['Space_Grotesk'] text-[10px] font-semibold backdrop-blur-md uppercase tracking-[0.1em]">Beginner</span>
                                    </div>
                                </div>
                                <div className="p-6 flex-1 flex flex-col glass-card-inner">
                                    <h4 className="font-['Space_Grotesk'] text-[24px] leading-[1.2] font-semibold text-[#e1e0fb] mb-2">Identifying Rug Pulls</h4>
                                    <p className="text-sm text-[#b9cacb] mb-6 flex-1">Learn to spot malicious token contracts, hidden mint functions, and liquidity locks before investing.</p>
                                    <div className="flex items-center justify-between mt-auto">
                                        <div className="flex items-center gap-1 text-xs text-[#849495] font-['Space_Grotesk'] font-semibold tracking-[0.1em] uppercase">
                                            <span className="material-symbols-outlined text-[16px]">schedule</span>
                                            2.5 Hours
                                        </div>
                                        <Link to="/courses/2" className="px-4 py-2 rounded border border-[#7df4ff]/30 text-[#7df4ff] hover:bg-[#7df4ff]/10 font-['Space_Grotesk'] text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors neon-border">Enroll</Link>
                                    </div>
                                </div>
                            </article>

                            {/* Card 2 */}
                            <article className="glass-panel rounded-xl overflow-hidden group flex flex-col hover:border-[#7df4ff]/50 transition-colors duration-300">
                                <div className="h-48 relative overflow-hidden bg-[#0b0c1f]">
                                    <div
                                        className="absolute inset-0 bg-cover bg-center opacity-50 group-hover:opacity-70 transition-all duration-500 group-hover:scale-105"
                                        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuADaNMrNOzMd6eFUQzpmijzSr_uVIneb8C0XbinZo1Xd0dsOiTqb1CYXdO1jgKsDa_s9wx0U6e3SliHtN11cppJy0GJl7GyJgbDgg59suHN7sfiRwfGF1lTMzHOBKZiyZQ_5dan-XRAeYag778ERq8nh4J2oNVyD4yQEDQs2Kp-Tezs5W91VrUFZwQbDxUl4D3c5lfQ0bgcjDJiC-j0sbM2RjQyhQpW5RTnweBPKREOJvxR-NvYjIUpx9uEG-nKm59gG_GU9zNeWseA')" }}
                                    ></div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#111225] to-transparent"></div>
                                    <div className="absolute top-4 left-4">
                                        <span className="px-2 py-1 rounded bg-[#111225]/80 border border-[#7df4ff]/30 text-[#7df4ff] font-['Space_Grotesk'] text-[10px] font-semibold backdrop-blur-md uppercase tracking-[0.1em]">Intermediate</span>
                                    </div>
                                </div>
                                <div className="p-6 flex-1 flex flex-col glass-card-inner">
                                    <h4 className="font-['Space_Grotesk'] text-[24px] leading-[1.2] font-semibold text-[#e1e0fb] mb-2 group-hover:text-[#7df4ff] transition-colors">Smart Contract Fundamentals</h4>
                                    <p className="text-sm text-[#b9cacb] mb-6 flex-1">Master Solidity basics, understand state variables, and build your first secure ERC-20 token.</p>
                                    <div className="flex items-center justify-between mt-auto">
                                        <div className="flex items-center gap-1 text-xs text-[#849495] font-['Space_Grotesk'] font-semibold tracking-[0.1em] uppercase">
                                            <span className="material-symbols-outlined text-[16px]">schedule</span>
                                            5.0 Hours
                                        </div>
                                        <Link to="/courses/3" className="px-4 py-2 rounded border border-[#7df4ff]/30 text-[#7df4ff] hover:bg-[#7df4ff]/10 font-['Space_Grotesk'] text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors neon-border">Enroll</Link>
                                    </div>
                                </div>
                            </article>

                            {/* Card 3 */}
                            <article className="glass-panel rounded-xl overflow-hidden group flex flex-col hover:border-[#ecb2ff]/50 transition-colors duration-300">
                                <div className="h-48 relative overflow-hidden bg-[#0b0c1f]">
                                    <div
                                        className="absolute inset-0 bg-cover bg-center opacity-50 group-hover:opacity-70 transition-all duration-500 group-hover:scale-105"
                                        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD5-Y_wJfwy_qfG3-j0lcPP4aOLlqvNut2SBNOUWA0yeXg7QDj5m_QXt7fffsQgESyWkdx_nQvXpKYpcDgJmBAtAICNRscREJA9A62rUAxa8r9S57PUdQymtXpHg2o2SHePA_QrIW5mwXjBb4cHJRFGUqLfG4XILGX_T9lfpbc8hQbYJxtdgT9VMSngeGDcQBdT5jX4QbUeYKMPg83yhrxFtdfD6_5w6Bldcc-kdWEDAbbQnFQjFfJmPeDSyj2kghYUweuMuXybAzLA')" }}
                                    ></div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#111225] to-transparent"></div>
                                    <div className="absolute top-4 left-4">
                                        <span className="px-2 py-1 rounded bg-[#111225]/80 border border-[#ecb2ff]/50 text-[#ecb2ff] font-['Space_Grotesk'] text-[10px] font-semibold backdrop-blur-md uppercase tracking-[0.1em] shadow-[0_0_10px_rgba(236,178,255,0.2)]">Pro</span>
                                    </div>
                                </div>
                                <div className="p-6 flex-1 flex flex-col glass-card-inner">
                                    <h4 className="font-['Space_Grotesk'] text-[24px] leading-[1.2] font-semibold text-[#e1e0fb] mb-2 group-hover:text-[#ecb2ff] transition-colors">Honeypot Detection</h4>
                                    <p className="text-sm text-[#b9cacb] mb-6 flex-1">Advanced techniques to analyze bytecodes and transaction traces to avoid un-sellable token traps.</p>
                                    <div className="flex items-center justify-between mt-auto">
                                        <div className="flex items-center gap-1 text-xs text-[#849495] font-['Space_Grotesk'] font-semibold tracking-[0.1em] uppercase">
                                            <span className="material-symbols-outlined text-[16px]">schedule</span>
                                            4.2 Hours
                                        </div>
                                        <Link to="/courses/4" className="px-4 py-2 rounded border border-[#ecb2ff]/30 text-[#ecb2ff] hover:bg-[#ecb2ff]/10 font-['Space_Grotesk'] text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors shadow-[0_0_10px_rgba(236,178,255,0.1)] hover:shadow-[0_0_15px_rgba(236,178,255,0.3)]">Enroll</Link>
                                    </div>
                                </div>
                            </article>

                        </div>
                    </section>
                </div>
            </main>

            {/* BottomNavBar (Mobile Only) */}
            {!embedded && <nav className="md:hidden fixed bottom-0 w-full z-50 flex justify-around items-center h-16 bg-slate-950/80 backdrop-blur-xl border-t border-white/5 pb-safe">
                <Link className="flex flex-col items-center gap-1 p-2 text-slate-500" to="/learning-dashboard">
                    <span className="material-symbols-outlined">dashboard</span>
                </Link>
                <Link className="flex flex-col items-center gap-1 p-2 text-cyan-400" to="/courses">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
                </Link>
                <Link className="flex flex-col items-center gap-1 p-2 text-slate-500" to="/certificate">
                    <span className="material-symbols-outlined">verified</span>
                </Link>
                <Link className="flex flex-col items-center gap-1 p-2 text-slate-500" to="/ai-mentor">
                    <span className="material-symbols-outlined">groups</span>
                </Link>
            </nav>}
        </div>
    );
};

export default LearningDashboard;
