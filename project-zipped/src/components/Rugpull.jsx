const Rugpull = () => {
    return (
        <div className="bg-[#111225] text-[#e1e0fb] font-['Manrope'] text-[16px] leading-[1.6] selection:bg-[#00f0ff] selection:text-[#006970] min-h-screen flex flex-col antialiased">

            {/* TopNavBar */}
            <nav className="fixed top-0 w-full z-50 bg-slate-950/40 backdrop-blur-xl border-b border-white/10 shadow-[0_0_20px_rgba(0,240,255,0.1)]">
                <div className="flex justify-between items-center px-8 h-16 w-full max-w-[1280px] mx-auto">
                    <div className="flex items-center gap-8">
                        <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent font-['Space_Grotesk'] tracking-tight">CryptoShield Academy</span>
                        <div className="hidden md:flex items-center gap-6">
                            <a className="text-slate-400 hover:text-slate-200 font-['Space_Grotesk'] tracking-tight transition-all duration-300" href="#">Dashboard</a>
                            <a className="text-cyan-400 border-b-2 border-cyan-400 pb-1 font-['Space_Grotesk'] tracking-tight transition-all duration-300" href="#">Courses</a>
                            <a className="text-slate-400 hover:text-slate-200 font-['Space_Grotesk'] tracking-tight transition-all duration-300" href="#">Portfolio</a>
                            <a className="text-slate-400 hover:text-slate-200 font-['Space_Grotesk'] tracking-tight transition-all duration-300" href="#">Network</a>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="p-2 text-slate-400 hover:bg-white/5 transition-all duration-300 active:scale-95 cursor-pointer rounded-full flex items-center justify-center">
                            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>notifications</span>
                        </button>
                        <button className="p-2 text-slate-400 hover:bg-white/5 transition-all duration-300 active:scale-95 cursor-pointer rounded-full flex items-center justify-center">
                            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>settings</span>
                        </button>
                        <div className="h-8 w-8 rounded-full overflow-hidden border border-cyan-400/50">
                            <img alt="User profile avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCENxYh1FnAJim3UyalqJE004NeD3dSx2XOF2QFnvEvAlwFrCVzzYvIW2xTm7aVybJ6SdVrnIECcqv9vG_yk9TgVtB4m9yxr-wah4Mpd6NvuhQEbp97GFuceVuzIdtY-OHCAcppQl08kHvGgC6U4e3IAW1bNt7vYRWBnR7KYHbc_2yeeZv5wTo2JZuS1b3Mup_EAVDkCNW88rWmWIze30m-cSIrzmRgrcKzgI6JxALbQi9-u1bz2tZSY3unIrNWSKL0UYGyCw8bmMeW" />
                        </div>
                    </div>
                </div>
            </nav>

            <div className="flex flex-1 pt-16">

                {/* SideNavBar */}
                <aside className="h-[calc(100vh-64px)] w-72 sticky top-16 left-0 bg-slate-900/60 backdrop-blur-2xl border-r border-white/10 shadow-2xl flex flex-col pt-8 pb-8 z-40 hidden lg:flex">
                    <div className="px-6 mb-8">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center neon-glow-primary shrink-0">
                                <span className="material-symbols-outlined text-white" style={{ fontSize: '20px' }}>security</span>
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-lg font-['Space_Grotesk'] leading-tight">Crypto Security 101</h3>
                                <p className="text-slate-400 text-[12px] font-['Space_Grotesk'] mt-1">Module 2: Key Management</p>
                            </div>
                        </div>
                    </div>
                    <nav className="flex-1 overflow-y-auto custom-scrollbar divide-y divide-white/5">
                        <div className="py-2">
                            <div className="px-3 py-1">
                                <a className="flex items-center gap-3 px-3 py-3 rounded-lg text-slate-400 hover:bg-white/5 hover:text-white transition-colors duration-200 font-['Space_Grotesk'] text-sm" href="#">
                                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>info</span>
                                    <span>Introduction</span>
                                </a>
                            </div>
                            <div className="px-3 py-1">
                                <a className="flex items-center gap-3 px-3 py-3 rounded-lg bg-cyan-500/10 text-cyan-400 border-r-4 border-cyan-400 transition-colors duration-200 font-['Space_Grotesk'] text-sm" href="#">
                                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>vpn_key</span>
                                    <span>Private Key Safety</span>
                                </a>
                            </div>
                            <div className="px-3 py-1">
                                <a className="flex items-center gap-3 px-3 py-3 rounded-lg text-slate-400 hover:bg-white/5 hover:text-white transition-colors duration-200 font-['Space_Grotesk'] text-sm" href="#">
                                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>ac_unit</span>
                                    <span>Cold Storage</span>
                                </a>
                            </div>
                            <div className="px-3 py-1">
                                <a className="flex items-center gap-3 px-3 py-3 rounded-lg text-slate-400 hover:bg-white/5 hover:text-white transition-colors duration-200 font-['Space_Grotesk'] text-sm" href="#">
                                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>gavel</span>
                                    <span>Smart Contract Risks</span>
                                </a>
                            </div>
                            <div className="px-3 py-1">
                                <a className="flex items-center gap-3 px-3 py-3 rounded-lg text-slate-400 hover:bg-white/5 hover:text-white transition-colors duration-200 font-['Space_Grotesk'] text-sm" href="#">
                                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>verified</span>
                                    <span>Final Assessment</span>
                                </a>
                            </div>
                        </div>
                    </nav>
                    <div className="px-6 mt-auto pt-8 border-t border-white/5">
                        <button className="w-full py-3 bg-white/5 border border-cyan-400/30 rounded-xl text-cyan-400 font-['Space_Grotesk'] text-[14px] hover:bg-cyan-400/10 transition-all duration-300 mb-6 active:scale-95">
                            Ask AI Mentor
                        </button>
                        <div className="space-y-1">
                            <a className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:text-white transition-colors font-['Space_Grotesk'] text-xs" href="#">
                                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>description</span>
                                <span>Resources</span>
                            </a>
                            <a className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:text-white transition-colors font-['Space_Grotesk'] text-xs" href="#">
                                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>help</span>
                                <span>Support</span>
                            </a>
                        </div>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 p-4 md:p-8 overflow-y-auto custom-scrollbar h-[calc(100vh-64px)] w-full min-w-0">
                    <div className="max-w-[1200px] mx-auto">

                        {/* Header */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                            <div>
                                <h1 className="font-['Space_Grotesk'] text-[32px] leading-[1.2] tracking-[-0.01em] font-semibold text-white mb-2">Module 2: Identifying Rug Pulls</h1>
                                <p className="text-[#b9cacb] font-['Manrope'] text-[16px]">Learn the forensic patterns of liquidity drain and developer exit scams.</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="px-4 py-2 glass-panel rounded-full flex items-center gap-2 border-[#00dbe9]/30">
                                    <span className="h-2 w-2 rounded-full bg-[#00dbe9] neon-glow-primary animate-pulse"></span>
                                    <span className="font-['Space_Grotesk'] text-[12px] leading-[1] tracking-[0.1em] font-semibold uppercase text-[#00dbe9]">LIVE LESSON</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">

                            {/* Video Player Column */}
                            <div className="xl:col-span-8 space-y-8">

                                <div className="relative group aspect-video rounded-3xl overflow-hidden glass-panel border-white/5 shadow-2xl">
                                    <img
                                        className="w-full h-full object-cover opacity-60"
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7DlGJnhfvZXfxu_LqYM98VEKsn4_DYerxpGuOYH1JqDuO2VtmajsyBYq_LJcI6K6-oEdc4KrR1ANomZVp7cmtVZP1G3cmpT9D9jpmkE0P-V0nsXQVeDBJ2Y3vLaa0grfr3x_YV9Z8nZvDyimds7AECEGmsO8K9B0JyY53CW4zbsvwDa_iBsQLZ3edY4tui4qxnOZCCsEdUP3nCi7m12usUr4N6etqUzEm3Q9NMsdA3HQzE8oCTGybEPCNC-pr0VYYWogjin4ydZZl"
                                        alt="Video thumbnail"
                                    />

                                    {/* Custom Playback Overlay */}
                                    <div className="absolute inset-0 flex flex-col justify-between p-6 bg-gradient-to-t from-[#111225]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="flex justify-end">
                                            <span className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-lg text-xs font-['Space_Grotesk'] font-semibold tracking-[0.1em] text-[#dbfcff]">1080P HD</span>
                                        </div>
                                        <div className="space-y-4">
                                            {/* Progress Bar */}
                                            <div className="relative h-1 w-full bg-white/20 rounded-full cursor-pointer">
                                                <div className="absolute top-0 left-0 h-full w-1/3 bg-[#00dbe9] neon-glow-primary rounded-full"></div>
                                                <div className="absolute top-1/2 left-1/3 -translate-y-1/2 h-3 w-3 bg-white rounded-full shadow-lg"></div>
                                            </div>
                                            {/* Controls */}
                                            <div className="flex flex-wrap items-center justify-between gap-4">
                                                <div className="flex items-center gap-4 md:gap-6">
                                                    <button className="text-white hover:text-[#dbfcff] transition-colors"><span className="material-symbols-outlined" style={{ fontSize: '24px' }}>skip_previous</span></button>
                                                    <button className="h-10 w-10 md:h-12 md:w-12 bg-[#dbfcff] text-[#00363a] rounded-full flex items-center justify-center hover:scale-110 transition-transform active:scale-95">
                                                        <span className="material-symbols-outlined" style={{ fontSize: '24px', fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                                                    </button>
                                                    <button className="text-white hover:text-[#dbfcff] transition-colors"><span className="material-symbols-outlined" style={{ fontSize: '24px' }}>skip_next</span></button>
                                                    <div className="hidden md:flex items-center gap-3">
                                                        <span className="material-symbols-outlined text-white text-xl" style={{ fontSize: '20px' }}>volume_up</span>
                                                        <div className="w-20 h-1 bg-white/20 rounded-full">
                                                            <div className="h-full w-3/4 bg-white rounded-full"></div>
                                                        </div>
                                                    </div>
                                                    <span className="text-sm font-['Space_Grotesk'] font-medium tracking-[0.05em] text-white/80">12:45 / 38:20</span>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <button className="text-white hover:text-[#dbfcff] transition-colors"><span className="material-symbols-outlined" style={{ fontSize: '24px' }}>settings</span></button>
                                                    <button className="text-white hover:text-[#dbfcff] transition-colors"><span className="material-symbols-outlined" style={{ fontSize: '24px' }}>fullscreen</span></button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Static Play Icon for Non-hover */}
                                    <div className="absolute inset-0 flex items-center justify-center group-hover:hidden transition-all">
                                        <div className="h-20 w-20 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center">
                                            <span className="material-symbols-outlined text-white" style={{ fontSize: '40px', fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Lesson Notes Section */}
                                <div className="space-y-6">
                                    <div className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-[#ecb2ff]" style={{ fontSize: '28px' }}>sticky_note_2</span>
                                        <h2 className="font-['Space_Grotesk'] text-[24px] font-medium tracking-[0.05em] text-white">Lesson Notes</h2>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="glass-panel p-6 rounded-2xl border-white/5 hover:border-[#00dbe9]/30 transition-all group">
                                            <div className="h-10 w-10 rounded-lg bg-[#00f0ff]/10 flex items-center justify-center mb-4 text-[#00f0ff] group-hover:neon-glow-primary transition-all">
                                                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>lock</span>
                                            </div>
                                            <h4 className="text-white font-['Space_Grotesk'] text-[18px] font-bold mb-2">Liquidity Lock Verification</h4>
                                            <p className="text-[#b9cacb] font-['Manrope'] text-sm leading-relaxed">Ensure liquidity is locked in a reputable third-party locker (e.g., Unicrypt) for at least 6-12 months.</p>
                                        </div>
                                        <div className="glass-panel p-6 rounded-2xl border-white/5 hover:border-[#cf5cff]/30 transition-all group">
                                            <div className="h-10 w-10 rounded-lg bg-[#cf5cff]/10 flex items-center justify-center mb-4 text-[#cf5cff] group-hover:neon-glow-secondary transition-all">
                                                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>group</span>
                                            </div>
                                            <h4 className="text-white font-['Space_Grotesk'] text-[18px] font-bold mb-2">Top Holder Concentration</h4>
                                            <p className="text-[#b9cacb] font-['Manrope'] text-sm leading-relaxed">Analyze wallet distribution. If 5 wallets hold &gt;20% excluding burn addresses, exit risk is extremely high.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* AI Mentor Sidebar */}
                            <div className="xl:col-span-4">
                                <div className="sticky top-0 h-[800px] max-h-[calc(100vh-120px)] flex flex-col glass-panel rounded-3xl border-white/5 shadow-2xl overflow-hidden">

                                    {/* Chat Header */}
                                    <div className="p-6 border-b border-white/10 bg-white/5">
                                        <div className="flex items-center gap-3">
                                            <div className="relative">
                                                <div className="h-12 w-12 rounded-full border-2 border-[#00dbe9] p-1">
                                                    <img alt="AI Mentor Avatar" className="w-full h-full rounded-full bg-slate-800 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWiPfFkIvRhK5M9ypHpHNAZKfifL_rFQyxtn1iZ33toVW80csEGf0PQDCwpYklxC6As9U8ET7iajZM4BogmmdYrSn5KvSSijyzPFEtIy9upIU0r7bHdL-qa0min2yf-hI5oQbcn0kfXPgllDekbS6gFvOVx3Qt7x32RSnSCZrmXvJ0NUv4bictQv4GSYPRDtGXbqZsT4i9twX84YDsGB9fdO55VZmQBg1To2-uTc9SrklTFLcD_yU6wr32OBd9Xn_o1hOzM5BoNNm5" />
                                                </div>
                                                <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-[#111225]"></div>
                                            </div>
                                            <div>
                                                <h3 className="text-white font-['Space_Grotesk'] text-[16px] font-bold">Neural AI Mentor</h3>
                                                <p className="text-[#00dbe9] text-[10px] font-['Space_Grotesk'] uppercase tracking-widest">Active Analysis</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Chat Messages */}
                                    <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2 text-[10px] font-['Space_Grotesk'] text-slate-500 uppercase tracking-tighter">
                                                <span>System Timestamp</span>
                                                <div className="flex-1 h-[1px] bg-white/5"></div>
                                                <span>14:32:01</span>
                                            </div>
                                            <div className="p-4 rounded-2xl rounded-tl-none bg-white/5 border border-white/10 text-sm text-[#b9cacb] font-['Manrope'] leading-relaxed">
                                                Hello! I'm monitoring your progress. At this stage of the video, we're discussing <span className="text-[#00dbe9] font-bold">LP (Liquidity Provider) Tokens</span>.
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <div className="p-4 rounded-2xl rounded-tl-none bg-white/5 border border-white/10 text-sm text-[#b9cacb] font-['Manrope'] leading-relaxed">
                                                Think of LP tokens as a "receipt" for the liquidity you put in. If the developer keeps these receipts, they can withdraw the entire pool at any time. This is the core mechanism of a rug pull.
                                            </div>
                                        </div>

                                        {/* User Query Placeholder */}
                                        <div className="flex justify-end">
                                            <div className="p-4 rounded-2xl rounded-tr-none bg-[#cf5cff]/10 border border-[#cf5cff]/20 text-sm text-[#ecb2ff] font-['Manrope'] leading-relaxed max-w-[80%]">
                                                Can you explain how to check if LP tokens are burned?
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <div className="p-4 rounded-2xl rounded-tl-none bg-white/5 border border-white/10 text-sm text-[#b9cacb] font-['Manrope'] leading-relaxed">
                                                Great question! You'll need to check the transaction history for the "Burn" address (usually 0x000...dead). If the LP tokens were sent there, they are gone forever, making the pool permanent.
                                            </div>
                                        </div>
                                    </div>

                                    {/* Chat Input */}
                                    <div className="p-4 border-t border-white/10 bg-[#111225]/50">
                                        <div className="relative group flex items-center">
                                            <input
                                                className="w-full bg-slate-950/50 border border-white/10 rounded-xl py-4 pl-5 pr-14 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00dbe9] focus:ring-1 focus:ring-[#00dbe9]/30 transition-all"
                                                placeholder="Ask about liquidity locks..."
                                                type="text"
                                            />
                                            <button className="absolute right-2 h-10 w-10 bg-[#00dbe9] text-[#002022] rounded-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg neon-glow-primary">
                                                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>send</span>
                                            </button>
                                        </div>
                                        <p className="text-[10px] text-slate-500 mt-3 text-center font-['Space_Grotesk'] font-semibold tracking-[0.1em] uppercase">AI MENTOR POWERED BY NEURAL-GEN v4.2</p>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>

            {/* Floating Action Button - Contextual for lesson */}
            <div className="fixed bottom-8 right-8 z-50">
                <button className="flex items-center gap-3 bg-gradient-to-r from-[#cf5cff] to-[#f8d8ff] text-[#480063] px-6 py-4 rounded-full font-['Space_Grotesk'] text-[16px] font-bold shadow-[0_10px_30px_rgba(207,92,255,0.3)] hover:scale-105 active:scale-95 transition-all scanning-sweep">
                    <span className="material-symbols-outlined" style={{ fontSize: '24px', fontVariationSettings: "'FILL' 1" }}>bolt</span>
                    Take Quick Quiz
                </button>
            </div>
        </div>
    );
};

export default Rugpull;
