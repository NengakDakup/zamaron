const RiskReportOutput = ({ embedded = false }) => {
    return (
        <div className="font-['Geist'] text-[16px] leading-[24px] bg-[#10131a] text-[#e1e2eb] min-h-screen flex flex-col relative overflow-x-hidden neural-bg selection:bg-[#00f0ff]/30 selection:text-[#00f0ff]">

            {/* Global Background Layer */}
            <div className="fixed top-0 left-0 w-full h-full z-[-1] pointer-events-none overflow-hidden bg-[#10131a]">
                <div className="absolute inset-0 neural-bg"></div>
                <div className="absolute top-[10%] left-[5%] w-[40%] h-[40%] bg-[#dbfcff]/5 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-[10%] right-[5%] w-[30%] h-[30%] bg-[#ebb2ff]/5 blur-[100px] rounded-full"></div>
            </div>

            {/* TopNavBar */}
            {!embedded && <header className="fixed top-0 w-full z-50 bg-white/5 backdrop-blur-[20px] border-b border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
                <div className="flex justify-between items-center w-full px-6 md:px-12 py-4 max-w-[1280px] mx-auto">
                    <div className="flex items-center gap-8">
                        <span className="font-['Sora'] text-[32px] leading-[40px] font-bold text-[#dbfcff] tracking-tighter">Zamaron</span>
                        <nav className="hidden md:flex gap-6">
                            <a className="text-[#b9cacb] font-medium hover:brightness-125 transition-all duration-300" href="#">Explorer</a>
                            <a className="text-[#dbfcff] font-bold border-b-2 border-[#00f0ff] pb-1 transition-all duration-300" href="#">Analytics</a>
                            <a className="text-[#b9cacb] font-medium hover:brightness-125 transition-all duration-300" href="#">Security</a>
                            <a className="text-[#b9cacb] font-medium hover:brightness-125 transition-all duration-300" href="#">Nodes</a>
                        </nav>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="bg-[#00f0ff]/20 text-[#dbfcff] border border-[#00f0ff]/40 px-6 py-2 rounded-lg font-medium hover:bg-[#00f0ff]/30 transition-all active:scale-95">Connect Wallet</button>
                        <div className="w-10 h-10 rounded-full bg-[#32353c] border border-white/10 overflow-hidden">
                            <img alt="User Profile Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaQoXzf993L6X3wVjS_ff1gph15f0gp6aVYbE8Drut5fS4nrAPi1PTPpug8Dte_Fr2JxN2iOb3av9Ib9KsGEGYwmCmx2u0sGSrcpf8u1DgP7mf3c3TSeiYmHmSCLWZEAJAIlv9MLjdog5CPxbtAbKAuSdr5Dm4qkd-pQR4PFtfY77j4qH5VGousuYH6OksVNpjVTaPsnjlvC7x4_Qi4WNQVR5VjxknyEwyMzRxFW-kGwfIFkgojQBml3TCbgPf1Cq8muhmM42ATtHd" />
                        </div>
                    </div>
                </div>
            </header>}

            {/* Main Content Area */}
            <main className={`flex-grow pb-12 px-4 md:px-12 max-w-[1280px] mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-6 relative z-10 ${embedded ? 'pt-8' : 'pt-28'}`}>

                {/* Left Column: Summary & Risk */}
                <div className="md:col-span-4 flex flex-col gap-6">

                    {/* Risk Score Panel */}
                    <div className="glass-panel risk-glow-red rounded-xl p-8 flex flex-col items-center text-center">
                        <span className="font-['JetBrains_Mono'] text-[14px] leading-[20px] tracking-[0.05em] font-medium text-[#ffb4ab] uppercase mb-4">Threat Detection Level</span>
                        <div className="relative w-48 h-48 flex items-center justify-center">
                            <svg className="w-full h-full -rotate-90">
                                <circle cx="96" cy="96" fill="none" r="88" stroke="rgba(147, 0, 10, 0.2)" strokeWidth="12"></circle>
                                <circle
                                    className="drop-shadow-[0_0_8px_rgba(255,180,171,0.8)]"
                                    cx="96" cy="96"
                                    fill="none"
                                    r="88"
                                    stroke="#ffb4ab"
                                    strokeDasharray="553"
                                    strokeDashoffset="83"
                                    strokeLinecap="round"
                                    strokeWidth="12"
                                ></circle>
                            </svg>
                            <div className="absolute flex flex-col items-center">
                                <span className="font-['Sora'] text-[48px] leading-[56px] tracking-[-0.02em] font-bold text-[#ffdad6]">85%</span>
                                <span className="font-['JetBrains_Mono'] text-[14px] text-[#ffb4ab]">High Risk</span>
                            </div>
                        </div>
                        <p className="mt-6 text-[#b9cacb] font-['Geist'] text-[16px]">Contract "Z-Protocol V2" exhibits critical vulnerabilities consistent with high-magnitude exploit patterns.</p>
                    </div>

                    {/* Liquidity Status */}
                    <div className="glass-panel rounded-xl p-6 refraction-border">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="material-symbols-outlined text-[#dbfcff]">waves</span>
                            <h3 className="font-['Sora'] text-[24px] leading-[32px] font-semibold text-[#e1e2eb]">Liquidity Status</h3>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between items-end border-b border-white/5 pb-2">
                                <span className="font-['JetBrains_Mono'] text-[14px] text-[#b9cacb]">Locked Liquidity</span>
                                <span className="font-['JetBrains_Mono'] text-[14px] text-[#ffb4ab]">12.4% (Critical)</span>
                            </div>
                            <div className="flex justify-between items-end border-b border-white/5 pb-2">
                                <span className="font-['JetBrains_Mono'] text-[14px] text-[#b9cacb]">Pool Age</span>
                                <span className="font-['JetBrains_Mono'] text-[14px] text-[#dbfcff]">2.4 Days</span>
                            </div>
                            <div className="flex justify-between items-end">
                                <span className="font-['JetBrains_Mono'] text-[14px] text-[#b9cacb]">Burn Ratio</span>
                                <span className="font-['JetBrains_Mono'] text-[14px] text-[#e1e2eb]">45.0%</span>
                            </div>
                        </div>
                        <div className="mt-6 p-4 bg-[#0b0e14] rounded-lg border border-white/5">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-2 h-2 rounded-full bg-[#ffb4ab] shadow-[0_0_8px_#ffb4ab]"></div>
                                <span className="font-['JetBrains_Mono'] text-[12px] tracking-[0.05em] text-[#ffb4ab]">RUG PULL WARNING</span>
                            </div>
                            <p className="text-[13px] text-[#b9cacb] leading-relaxed">Insufficient liquidity lock duration detected. Majority of pool tokens held by single EOA.</p>
                        </div>
                    </div>
                </div>

                {/* Right Column: Details & Technical */}
                <div className="md:col-span-8 flex flex-col gap-6">

                    {/* Vulnerability Breakdown */}
                    <div className="glass-panel rounded-xl p-8 refraction-border">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="font-['Sora'] text-[32px] leading-[40px] font-semibold text-[#e1e2eb]">Vulnerability Breakdown</h2>
                            <span className="bg-[#ffb4ab]/10 text-[#ffb4ab] px-3 py-1 rounded-full font-['JetBrains_Mono'] text-[12px] border border-[#ffb4ab]/20">3 Critical Found</span>
                        </div>
                        <div className="space-y-4">

                            {/* Vulnerability Item */}
                            <div className="group p-4 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-[#ffb4ab]">dangerous</span>
                                        <h4 className="font-['Geist'] text-[18px] leading-[28px] font-bold text-[#e1e2eb]">Reentrancy Pattern Detected</h4>
                                    </div>
                                    <span className="text-[#ffb4ab] font-['JetBrains_Mono'] text-[14px]">High</span>
                                </div>
                                <p className="text-[#b9cacb] mb-4 font-['Geist'] text-[16px]">External calls are made before state updates in the `withdrawAll()` function, allowing recursive balance draining.</p>
                                <div className="bg-[#0b0e14] p-4 rounded-md font-['JetBrains_Mono'] text-[13px] text-[#dbfcff]/80 overflow-x-auto border-l-4 border-[#ffb4ab]">
                                    <pre><code>{`function withdrawAll() external {
    uint256 bal = balances[msg.sender];
    (bool success, ) = msg.sender.call{value: bal}(""); // CRITICAL: State updated after call
    require(success);
    balances[msg.sender] = 0;
}`}</code></pre>
                                </div>
                            </div>

                            {/* Vulnerability Item */}
                            <div className="group p-4 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-[#8f0041]">bolt</span>
                                        <h4 className="font-['Geist'] text-[18px] leading-[28px] font-bold text-[#e1e2eb]">Flash Loan Manipulation Risk</h4>
                                    </div>
                                    <span className="text-[#8f0041] font-['JetBrains_Mono'] text-[14px]">Medium</span>
                                </div>
                                <p className="text-[#b9cacb] font-['Geist'] text-[16px]">Oracle dependency on spot price from a single Uniswap pair makes the vault susceptible to pricing manipulation via flash loans.</p>
                            </div>

                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Contract Ownership */}
                        <div className="glass-panel rounded-xl p-6 refraction-border">
                            <h3 className="font-['Sora'] text-[24px] leading-[32px] font-semibold mb-4 flex items-center gap-2 text-[#e1e2eb]">
                                <span className="material-symbols-outlined text-[#dbfcff]">shield_person</span>
                                Governance
                            </h3>
                            <div className="space-y-4">
                                <div className="p-4 bg-[#0b0e14] rounded-lg">
                                    <div className="font-['JetBrains_Mono'] text-[12px] text-[#849495] mb-1">Owner Address</div>
                                    <div className="font-['JetBrains_Mono'] text-[14px] text-[#e1e2eb] break-all">0x71C...4e21</div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="font-['Geist'] text-[16px] text-[#e1e2eb]">Proxy Pattern</span>
                                    <span className="bg-[#dbfcff]/10 text-[#00dbe9] px-2 py-0.5 rounded font-['JetBrains_Mono'] text-[12px]">Transparent</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="font-['Geist'] text-[16px] text-[#e1e2eb]">Timelock</span>
                                    <span className="text-[#ffb4ab] font-['JetBrains_Mono'] text-[12px]">Disabled</span>
                                </div>
                            </div>
                        </div>

                        {/* Analysis Logs */}
                        <div className="glass-panel rounded-xl p-6 refraction-border">
                            <h3 className="font-['Sora'] text-[24px] leading-[32px] font-semibold mb-4 flex items-center gap-2 text-[#e1e2eb]">
                                <span className="material-symbols-outlined text-[#dbfcff]">terminal</span>
                                Live Analysis
                            </h3>
                            <div className="font-['JetBrains_Mono'] text-[12px] text-[#dbfcff]/60 h-32 overflow-y-auto space-y-1">
                                <div>[14:22:01] Fetching bytecode... DONE</div>
                                <div>[14:22:03] Running Slither static analysis...</div>
                                <div>[14:22:05] Warning: Shadowing in _transfer()</div>
                                <div>[14:22:07] Neural network mapping 56 nodes...</div>
                                <div>[14:22:09] 3 critical exploits identified.</div>
                                <div className="animate-pulse">_</div>
                            </div>
                        </div>

                    </div>

                    {/* AI Mentor CTA */}
                    <div className="relative overflow-hidden glass-panel rounded-xl p-8 border-[#00f0ff]/30 bg-[#00f0ff]/5">
                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-2xl bg-[#00f0ff] flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.4)]">
                                    <span className="material-symbols-outlined text-[#006970] text-4xl">psychology</span>
                                </div>
                                <div>
                                    <h3 className="font-['Sora'] text-[24px] leading-[32px] font-semibold text-[#dbfcff]">Unsure about these results?</h3>
                                    <p className="text-[#b9cacb] font-['Geist'] text-[16px]">Ask our Neural Mentor to explain the risks in plain English.</p>
                                </div>
                            </div>
                            <button className="bg-[#00f0ff] text-[#006970] px-8 py-3 rounded-xl font-bold font-['Sora'] text-[24px] flex items-center gap-2 hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-[#00f0ff]/20">
                                Ask AI Mentor
                                <span className="material-symbols-outlined">arrow_forward</span>
                            </button>
                        </div>
                        {/* Background visual decoration */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#dbfcff]/10 blur-[80px] -translate-y-1/2 translate-x-1/2 rounded-full pointer-events-none"></div>
                    </div>

                </div>
            </main>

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

export default RiskReportOutput;
