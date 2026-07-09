const CourseProtocol = () => {
    return (
        <div className="relative z-10 flex w-full flex-1 flex-col">
            {/* Fixed Background Layer for Performance */}
            <div
                className="fixed inset-0 pointer-events-none z-[-1]"
                style={{
                    backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(0, 240, 255, 0.05) 0%, transparent 50%), radial-gradient(circle at 0% 100%, rgba(182, 0, 248, 0.03) 0%, transparent 50%)',
                }}
            />

            {/* Main Layout */}
            <div className="flex flex-1 h-full">
                <main className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col p-4 md:p-12 md:pt-12">
                    {/* Page Header */}
                    <div className="mb-12">
                        <h1 className="text-[32px] md:text-[48px] leading-[40px] md:leading-[56px] tracking-[-0.01em] md:tracking-[-0.02em] font-bold text-[#dbfcff] mb-2">
                            Protocol Knowledge Base
                        </h1>
                        <p className="text-[#b9cacb] text-[18px] leading-[28px] font-normal max-w-2xl">
                            Access classified documentation and training modules to master the Zamaron infrastructure. Filter by clearance level.
                        </p>
                    </div>

                    {/* Search & Filters */}
                    <div className="glass-panel rounded-xl p-6 mb-12 flex flex-col md:flex-row gap-6 items-center justify-between">
                        <div className="relative w-full md:w-1/2">
                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#b9cacb]">search</span>
                            <input
                                className="glass-input w-full rounded-full py-3 pl-12 pr-4 font-mono text-[14px] leading-[20px] tracking-[0.05em] font-medium placeholder:text-[#b9cacb]/50"
                                placeholder="Query knowledge matrix..."
                                type="text"
                            />
                        </div>
                        <div className="flex gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
                            <button className="px-6 py-2 rounded-full bg-[#00f0ff]/20 text-[#dbfcff] border border-[#00f0ff] font-mono text-[14px] leading-[20px] tracking-[0.05em] font-medium whitespace-nowrap">
                                All Modules
                            </button>
                            <button className="px-6 py-2 rounded-full glass-card text-[#b9cacb] font-mono text-[14px] leading-[20px] tracking-[0.05em] font-medium whitespace-nowrap hover:text-[#dbfcff]">
                                Beginner
                            </button>
                            <button className="px-6 py-2 rounded-full glass-card text-[#b9cacb] font-mono text-[14px] leading-[20px] tracking-[0.05em] font-medium whitespace-nowrap hover:text-[#dbfcff]">
                                Intermediate
                            </button>
                            <button className="px-6 py-2 rounded-full glass-card text-[#b9cacb] font-mono text-[14px] leading-[20px] tracking-[0.05em] font-medium whitespace-nowrap hover:text-[#dbfcff]">
                                Expert
                            </button>
                        </div>
                    </div>

                    {/* Course Grid (Bento style) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                        {/* Card 1 */}
                        <div className="glass-card rounded-xl p-6 flex flex-col h-full">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-lg bg-[#1d2026] flex items-center justify-center border border-white/10">
                                    <span className="material-symbols-outlined text-[#7df4ff]">currency_bitcoin</span>
                                </div>
                                <span className="chip-safe px-3 py-1 rounded text-[12px] font-mono flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80]"></span>
                                    Beginner
                                </span>
                            </div>
                            <h3 className="text-[20px] leading-[32px] font-semibold text-white mb-2">Cryptography Fundamentals</h3>
                            <p className="text-[#b9cacb] text-[14px] mb-6 flex-1">
                                Understand the basic cryptographic primitives securing the Zamaron ledger, including hash functions and digital signatures.
                            </p>
                            <div className="mt-auto">
                                <div className="flex justify-between text-[12px] font-mono text-[#b9cacb] mb-2">
                                    <span>Progress</span>
                                    <span className="text-[#dbfcff]">45%</span>
                                </div>
                                <div className="w-full h-1 bg-[#1d2026] rounded-full overflow-hidden">
                                    <div className="h-full bg-[#00f0ff] w-[45%] shadow-[0_0_10px_rgba(0,240,255,0.8)]"></div>
                                </div>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="glass-card rounded-xl p-6 flex flex-col h-full lg:col-span-2">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-lg bg-[#1d2026] flex items-center justify-center border border-white/10">
                                    <span className="material-symbols-outlined text-[#ebb2ff]">account_tree</span>
                                </div>
                                <span className="chip-warning px-3 py-1 rounded text-[12px] font-mono text-yellow-200 flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-yellow-400 shadow-[0_0_8px_#facc15]"></span>
                                    Intermediate
                                </span>
                            </div>
                            <h3 className="text-[24px] leading-[32px] font-semibold text-white mb-2">Smart Contract Vulnerabilities</h3>
                            <p className="text-[#b9cacb] text-[14px] mb-6 max-w-xl">
                                Deep dive into common attack vectors like Reentrancy, Flash Loan exploits, and Oracle manipulation. Includes live simulation environments.
                            </p>
                            <div className="mt-auto flex items-end justify-between">
                                <div className="w-1/2">
                                    <div className="flex justify-between text-[12px] font-mono text-[#b9cacb] mb-2">
                                        <span>Progress</span>
                                        <span>0%</span>
                                    </div>
                                    <div className="w-full h-1 bg-[#1d2026] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#00f0ff] w-0"></div>
                                    </div>
                                </div>
                                <button className="bg-transparent border border-white/20 text-white hover:border-[#dbfcff] hover:text-[#dbfcff] px-4 py-2 rounded font-mono text-[12px] transition-all">
                                    Begin Module
                                </button>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="glass-card rounded-xl p-6 flex flex-col h-full">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-lg bg-[#1d2026] flex items-center justify-center border border-white/10">
                                    <span className="material-symbols-outlined text-[#ffb1c3]">bug_report</span>
                                </div>
                                <span className="chip-danger px-3 py-1 rounded text-[12px] font-mono text-red-200 flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]"></span>
                                    Expert
                                </span>
                            </div>
                            <h3 className="text-[20px] leading-[32px] font-semibold text-white mb-2">Advanced Threat Modeling</h3>
                            <p className="text-[#b9cacb] text-[14px] mb-6 flex-1">
                                Construct comprehensive threat models for decentralized protocols. Requires prior clearance in fundamental security architectures.
                            </p>
                            <div className="mt-auto flex items-center gap-2 text-[#b9cacb] text-[12px] font-mono">
                                <span className="material-symbols-outlined text-[16px]">lock</span>
                                <span>Prerequisites required</span>
                            </div>
                        </div>

                        {/* Card 4 */}
                        <div className="glass-card rounded-xl p-6 flex flex-col h-full">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-lg bg-[#1d2026] flex items-center justify-center border border-white/10">
                                    <span className="material-symbols-outlined text-[#dbfcff]">monitoring</span>
                                </div>
                                <span className="chip-safe px-3 py-1 rounded text-[12px] font-mono flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80]"></span>
                                    Beginner
                                </span>
                            </div>
                            <h3 className="text-[20px] leading-[32px] font-semibold text-white mb-2">Ledger Analytics 101</h3>
                            <p className="text-[#b9cacb] text-[14px] mb-6 flex-1">
                                Learn to read the Zamaron threat map and interpret raw transaction data for basic anomaly detection.
                            </p>
                            <div className="mt-auto">
                                <div className="flex justify-between text-[12px] font-mono text-[#b9cacb] mb-2">
                                    <span>Progress</span>
                                    <span className="text-[#dbfcff]">100%</span>
                                </div>
                                <div className="w-full h-1 bg-[#1d2026] rounded-full overflow-hidden">
                                    <div className="h-full bg-[#00f0ff] w-full shadow-[0_0_10px_rgba(0,240,255,0.8)]"></div>
                                </div>
                            </div>
                        </div>

                    </div>
                </main>
            </div>

            {/* Footer */}
            <footer className="mx-auto mt-auto flex w-full max-w-[1280px] flex-col items-center justify-between border-t border-white/5 bg-transparent px-4 py-8 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] text-[#00dbe9] md:flex-row md:px-12 z-20">
                <p className="mb-4 text-[#b9cacb] md:mb-0">&copy; 2024 Zamaron Protocol. All rights reserved.</p>
                <ul className="flex flex-wrap justify-center gap-6">
                    {['Terms of Service', 'Privacy Policy', 'Documentation', 'Community'].map((item) => (
                        <li key={item}><a className="text-[#849495] opacity-80 transition-all hover:text-[#00dbe9] hover:opacity-100" href="#">{item}</a></li>
                    ))}
                </ul>
            </footer>
        </div>
    );
};

export default CourseProtocol;
