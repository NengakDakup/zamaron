import { Link } from 'react-router-dom';

const ScamDetectorTerminal = ({ embedded = false }) => {
    return (
        <div className={`bg-[#111225] font-['Manrope'] text-[16px] leading-[1.6] text-[#e1e0fb] selection:bg-[#00f0ff] selection:text-[#006970] digital-matrix antialiased flex ${embedded ? 'flex-1 flex-col h-full' : 'min-h-screen'}`}>

            {/* SideNavBar Anchor */}
            {!embedded && <aside className="fixed left-0 top-0 h-full flex flex-col bg-slate-950/60 backdrop-blur-2xl w-64 border-r border-white/5 shadow-2xl z-50 font-['Space_Grotesk'] font-medium">
                <div className="p-8">
                    <span className="text-xl font-black text-cyan-400">ZAMARON</span>
                    <div className="mt-8 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full border border-cyan-400/30 p-0.5 overflow-hidden">
                            <img
                                alt="User Profile Hologram"
                                className="w-full h-full object-cover rounded-full"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6vzw8f34h5udOo6ZVtGYRLB7MTn7tlZzgvWZAaCg5TMPYmILJ2cbzBdO2VLFyWSJbVMN5DYN-EOIL-0YUcy1Jyc7pFb5Jl8QW9zQkpugpXcWSTIW9PHnJVT0krVxTS5gtZOI7FS5s1M5NolJ34EkzcK-sinUXj23jAv2VEuN6oXyzkcG-kfq5IcSlXyVHuml9XmznMXWh2UvFYmsrqZV2SKNJLXVAsLPst8Mqj---mzynYTeIPSVkn8EK8C3KBCb2hf9HwnYDtuFg"
                            />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-white leading-none">Zamaron Terminal</p>
                            <p className="text-[10px] text-cyan-400 uppercase tracking-widest mt-1">Elite Access</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 mt-4">
                    <Link className="text-slate-500 flex items-center gap-3 px-6 py-4 hover:bg-white/5 hover:text-cyan-200 transition-all" to="/dashboard">
                        <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>dashboard</span>
                        <span>Dashboard</span>
                    </Link>
                    <Link className="bg-cyan-500/10 text-cyan-400 border-r-4 border-cyan-400 flex items-center gap-3 px-6 py-4 translate-x-1 transition-transform" to="/scam-terminal">
                        <span className="material-symbols-outlined" style={{ fontSize: '24px', fontVariationSettings: "'FILL' 1" }}>security</span>
                        <span>Scam Detector</span>
                    </Link>
                    <Link className="text-slate-500 flex items-center gap-3 px-6 py-4 hover:bg-white/5 hover:text-cyan-200 transition-all" to="/courses">
                        <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>school</span>
                        <span>Course Library</span>
                    </Link>
                    <Link className="text-slate-500 flex items-center gap-3 px-6 py-4 hover:bg-white/5 hover:text-cyan-200 transition-all" to="/risk-report">
                        <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>analytics</span>
                        <span>Risk Reports</span>
                    </Link>
                    <Link className="text-slate-500 flex items-center gap-3 px-6 py-4 hover:bg-white/5 hover:text-cyan-200 transition-all" to="/profile">
                        <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>settings</span>
                        <span>Settings</span>
                    </Link>
                </nav>

                <div className="p-6 border-t border-white/5">
                    <div className="glass-panel p-4 rounded-xl">
                        <p className="text-[10px] uppercase text-slate-500 mb-1">Network Status</p>
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-cyan-400 rounded-full status-dot-pulse"></span>
                            <span className="text-xs text-white">Mainnet Online</span>
                        </div>
                    </div>
                </div>
            </aside>}

            {/* Main Content Canvas */}
            <main className={`flex flex-col ${embedded ? 'flex-1 w-full' : 'pl-64 min-h-screen w-[calc(100%-16rem)]'}`}>

                {/* Top Control Bar */}
                {!embedded && <header className="h-20 flex items-center justify-between px-8 border-b border-white/10 backdrop-blur-xl sticky top-0 z-40 bg-slate-950/20">
                    <h1 className="font-['Space_Grotesk'] text-[32px] leading-[1.2] tracking-[-0.01em] font-semibold text-[#e1e0fb]">
                        AI Scam Detector
                    </h1>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 text-[#dbfcff] font-medium">
                            <span className="material-symbols-outlined text-xl" style={{ fontSize: '24px' }}>shield_person</span>
                            <span className="text-sm">Neural Link Active</span>
                        </div>
                        <button className="bg-[#00f0ff]/10 border border-[#00f0ff] text-[#00f0ff] px-4 py-2 rounded font-['Space_Grotesk'] text-[12px] leading-[1] tracking-[0.1em] font-semibold hover:bg-[#00f0ff] hover:text-[#006970] transition-all">
                            Generate Risk Report
                        </button>
                    </div>
                </header>}

                <div className="p-8 max-w-[1280px] mx-auto w-full flex-grow">

                    {/* Central Search Area */}
                    <section className="mb-12">
                        <div className="glass-panel p-10 rounded-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                                <span className="material-symbols-outlined" style={{ fontSize: '120px', fontVariationSettings: "'FILL' 1" }}>security_update_good</span>
                            </div>
                            <div className="relative z-10">
                                <h2 className="font-['Space_Grotesk'] text-[32px] leading-[1.2] tracking-[-0.01em] font-semibold text-white mb-2">
                                    Institutional-Grade Analysis
                                </h2>
                                <p className="text-[#b9cacb] max-w-2xl mb-8">
                                    Deploy our neural engine to scan smart contracts, domains, and wallet clusters for malicious signatures in milliseconds.
                                </p>

                                <div className="flex flex-col sm:flex-row gap-4 p-2 bg-slate-950/50 border border-white/10 rounded-xl focus-within:border-cyan-400 transition-all neo-glow-primary">
                                    <div className="flex-1 flex items-center px-4">
                                        <span className="material-symbols-outlined text-slate-500 mr-3" style={{ fontSize: '24px' }}>search</span>
                                        <input
                                            className="bg-transparent border-none outline-none text-white w-full focus:ring-0 placeholder:text-slate-600 font-['Space_Grotesk'] text-[16px] font-medium tracking-[0.05em]"
                                            placeholder="Enter Contract Address, Website URL, or ENS Name..."
                                            type="text"
                                        />
                                    </div>
                                    <button className="bg-[#00f0ff] text-[#006970] px-8 py-4 rounded-lg font-['Space_Grotesk'] text-[12px] leading-[1] font-semibold uppercase tracking-widest hover:brightness-110 transition-all flex items-center justify-center gap-2 shrink-0">
                                        <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>rocket_launch</span>
                                        Scan Frontier
                                    </button>
                                </div>

                                <div className="mt-4 flex flex-wrap gap-6 text-[10px] uppercase tracking-tighter text-slate-500 font-['Space_Grotesk']">
                                    <span>Supported: Ethereum, Solana, Polygon, Arbitrum</span>
                                    <span className="text-cyan-400">Total Scanned: 4.2M+ Contracts</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Technical Widgets Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-[24px] mb-12">

                        {/* Risk Heatmap (Bento Large) */}
                        <div className="lg:col-span-8 glass-panel rounded-2xl p-[24px] flex flex-col">
                            <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
                                <h3 className="font-['Space_Grotesk'] text-[20px] font-semibold tracking-[-0.01em] text-white flex items-center gap-2">
                                    <span className="material-symbols-outlined text-cyan-400" style={{ fontSize: '24px' }}>grid_view</span>
                                    Global Risk Cluster Map
                                </h3>
                                <div className="flex gap-2 font-['Space_Grotesk']">
                                    <span className="px-2 py-1 bg-red-500/10 text-red-400 text-[10px] border border-red-500/20 rounded font-semibold uppercase tracking-wider">Critical Zone</span>
                                    <span className="px-2 py-1 bg-cyan-500/10 text-cyan-400 text-[10px] border border-cyan-500/20 rounded font-semibold uppercase tracking-wider">Secure</span>
                                </div>
                            </div>
                            <div className="h-64 w-full bg-slate-900/50 rounded-xl relative overflow-hidden flex-1">
                                <img
                                    alt="Risk Heatmap Visualization"
                                    className="w-full h-full object-cover opacity-50 mix-blend-screen"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAm0IBHu-ne1bOjydg4jsAecJ09ejqf5RvMvhaIMK0ApiKUcRTzthc7B8PtvFz1fjgbuvGDRGAhJm8Ly719z5kFekY0ebDy8wryrShv8CyDcx5nPuzd9Mj1zA1Xb18mP-dTrHkcW9y98LuqMfcXmtM0TTd8siAO_IgtwzT4_181l-dtyNUUMZ9rWNA1rMxO4bTNz-_EACszADkM0XDcfI10C98AmT1YK142Rk7oOESMyAdciqpnlRnSy9Aff8MgWs6u5_XMGb46Xn4"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent"></div>
                            </div>
                        </div>

                        {/* Network Health Gauge */}
                        <div className="lg:col-span-4 glass-panel rounded-2xl p-[24px] flex flex-col justify-between">
                            <div>
                                <h3 className="font-['Space_Grotesk'] text-[20px] font-semibold tracking-[-0.01em] text-white flex items-center gap-2 mb-2">
                                    <span className="material-symbols-outlined text-cyan-400" style={{ fontSize: '24px' }}>monitoring</span>
                                    Network Health
                                </h3>
                                <p className="text-xs text-[#b9cacb]">Real-time ecosystem vulnerability index.</p>
                            </div>

                            <div className="flex-1 flex items-center justify-center relative my-6">
                                <div className="w-40 h-40 rounded-full border-[10px] border-white/5 flex items-center justify-center relative">
                                    <div className="absolute inset-0 rounded-full border-[10px] border-t-cyan-400 border-r-cyan-400 border-b-transparent border-l-cyan-400 rotate-45 shadow-[0_0_15px_rgba(0,240,255,0.3)]"></div>
                                    <div className="text-center mt-2">
                                        <p className="font-['Space_Grotesk'] text-[48px] leading-[1.1] tracking-[-0.02em] font-bold text-white">94</p>
                                        <p className="text-[10px] uppercase tracking-widest text-cyan-400 font-bold font-['Space_Grotesk']">Stable</p>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-white/5 grid grid-cols-2 gap-4 font-['Space_Grotesk']">
                                <div>
                                    <p className="text-[10px] text-slate-500 font-semibold tracking-wider">THREATS DETECTED</p>
                                    <p className="text-sm font-bold text-red-400">12,402</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-slate-500 font-semibold tracking-wider">AI CONFIDENCE</p>
                                    <p className="text-sm font-bold text-cyan-400">99.8%</p>
                                </div>
                            </div>
                        </div>

                        {/* Recent Scans History */}
                        <div className="col-span-1 lg:col-span-12 glass-panel rounded-2xl overflow-hidden overflow-x-auto">
                            <div className="px-[24px] py-4 bg-white/5 flex justify-between items-center min-w-[800px]">
                                <h3 className="text-sm font-bold text-white uppercase tracking-widest font-['Space_Grotesk']">Recent Terminal Scans</h3>
                                <span className="material-symbols-outlined text-slate-500 hover:text-white cursor-pointer transition-colors">refresh</span>
                            </div>
                            <table className="w-full text-left min-w-[800px]">
                                <thead>
                                    <tr className="text-[10px] text-slate-500 uppercase border-b border-white/5 font-['Space_Grotesk'] tracking-wider">
                                        <th className="px-6 py-4 font-semibold">Target Entity</th>
                                        <th className="px-6 py-4 font-semibold">Timestamp</th>
                                        <th className="px-6 py-4 font-semibold">Security Tier</th>
                                        <th className="px-6 py-4 font-semibold">Risk Level</th>
                                        <th className="px-6 py-4 text-right font-semibold">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4 flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-[#323348] flex items-center justify-center shrink-0">
                                                <span className="material-symbols-outlined text-cyan-400 text-sm">token</span>
                                            </div>
                                            <div>
                                                <p className="text-white font-medium">FlashLoan Optimizer v3</p>
                                                <p className="text-[10px] text-slate-500 font-['Space_Grotesk'] tracking-wider">0x71C...4e8f</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-[#b9cacb]">2m ago</td>
                                        <td className="px-6 py-4">
                                            <span className="px-2 py-1 bg-green-500/10 text-green-400 text-[10px] border border-green-500/20 rounded font-['Space_Grotesk'] font-semibold tracking-wider uppercase">Institutional</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-16 h-1.5 bg-white/5 rounded-full overflow-hidden">
                                                    <div className="w-1/4 h-full bg-cyan-400"></div>
                                                </div>
                                                <span className="text-[10px] text-cyan-400 font-['Space_Grotesk'] font-semibold uppercase tracking-wider">Low</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-cyan-400 hover:underline text-xs font-['Space_Grotesk'] font-semibold tracking-wider uppercase">View Intel</button>
                                        </td>
                                    </tr>

                                    <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4 flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-[#323348] flex items-center justify-center shrink-0">
                                                <span className="material-symbols-outlined text-red-400 text-sm">public</span>
                                            </div>
                                            <div>
                                                <p className="text-white font-medium">yield-generator.io</p>
                                                <p className="text-[10px] text-slate-500 font-['Space_Grotesk'] tracking-wider">Suspicious Domain</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-[#b9cacb]">14m ago</td>
                                        <td className="px-6 py-4">
                                            <span className="px-2 py-1 bg-red-500/10 text-red-400 text-[10px] border border-red-500/20 rounded font-['Space_Grotesk'] font-semibold tracking-wider uppercase">Blacklisted</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-16 h-1.5 bg-white/5 rounded-full overflow-hidden">
                                                    <div className="w-[90%] h-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]"></div>
                                                </div>
                                                <span className="text-[10px] text-red-500 font-['Space_Grotesk'] font-semibold uppercase tracking-wider">Extreme</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-cyan-400 hover:underline text-xs font-['Space_Grotesk'] font-semibold tracking-wider uppercase">View Intel</button>
                                        </td>
                                    </tr>

                                    <tr className="hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4 flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-[#323348] flex items-center justify-center shrink-0">
                                                <span className="material-symbols-outlined text-yellow-400 text-sm">account_balance_wallet</span>
                                            </div>
                                            <div>
                                                <p className="text-white font-medium">Whale Cluster #402</p>
                                                <p className="text-[10px] text-slate-500 font-['Space_Grotesk'] tracking-wider">Laundered Flow detected</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-[#b9cacb]">22m ago</td>
                                        <td className="px-6 py-4">
                                            <span className="px-2 py-1 bg-yellow-500/10 text-yellow-400 text-[10px] border border-yellow-500/20 rounded font-['Space_Grotesk'] font-semibold tracking-wider uppercase">Watchlist</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-16 h-1.5 bg-white/5 rounded-full overflow-hidden">
                                                    <div className="w-2/3 h-full bg-yellow-400"></div>
                                                </div>
                                                <span className="text-[10px] text-yellow-400 font-['Space_Grotesk'] font-semibold uppercase tracking-wider">Medium</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-cyan-400 hover:underline text-xs font-['Space_Grotesk'] font-semibold tracking-wider uppercase">View Intel</button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                    </div>

                    {/* Global Threat Feed */}
                    <section>
                        <div className="flex items-center gap-3 mb-6">
                            <span className="w-3 h-3 bg-red-500 rounded-full status-dot-pulse"></span>
                            <h3 className="font-['Space_Grotesk'] text-[12px] leading-[1] font-semibold uppercase tracking-[0.1em] text-white">Live Global Threat Feed</h3>
                        </div>

                        <div className="space-y-4">
                            <div className="glass-panel p-4 rounded-xl flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 border-l-4 border-l-red-500">
                                <div className="shrink-0 text-red-500">
                                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1", fontSize: '24px' }}>warning</span>
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-white">Critical: Rugpull detected on Arbitrum network. Project "MoonVault" liquidity removed.</p>
                                    <p className="text-[10px] text-slate-500 mt-1 uppercase font-['Space_Grotesk'] font-semibold tracking-wider">Block #192,201,44 • 14:02:11 UTC</p>
                                </div>
                                <div className="text-xs font-mono text-slate-400 font-semibold tracking-wider bg-black/20 px-3 py-1.5 rounded self-start sm:self-auto">-$2,400,000 EST LOSS</div>
                            </div>

                            <div className="glass-panel p-4 rounded-xl flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 border-l-4 border-l-yellow-500">
                                <div className="shrink-0 text-yellow-500">
                                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1", fontSize: '24px' }}>report</span>
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-white">Suspicious Pattern: Batch wallet creation on Solana (1,200 new addresses in 30s).</p>
                                    <p className="text-[10px] text-slate-500 mt-1 uppercase font-['Space_Grotesk'] font-semibold tracking-wider">Network Signal • 13:58:45 UTC</p>
                                </div>
                                <div className="text-xs font-mono text-slate-400 font-semibold tracking-wider bg-black/20 px-3 py-1.5 rounded self-start sm:self-auto">SYBIL ATTEMPT DETECTED</div>
                            </div>

                            <div className="glass-panel p-4 rounded-xl flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 border-l-4 border-l-cyan-500">
                                <div className="shrink-0 text-cyan-500">
                                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1", fontSize: '24px' }}>info</span>
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-white">System: Neural model v4.2.0 successfully scanned ETH mainnet for proxy-upgrade backdoors.</p>
                                    <p className="text-[10px] text-slate-500 mt-1 uppercase font-['Space_Grotesk'] font-semibold tracking-wider">Maintenance log • 13:45:00 UTC</p>
                                </div>
                                <div className="text-xs font-mono text-slate-400 font-semibold tracking-wider bg-black/20 px-3 py-1.5 rounded self-start sm:self-auto">SCAN COMPLETE</div>
                            </div>
                        </div>
                    </section>

                </div>

                {/* Footer Anchor */}
                {!embedded && <footer className="w-full flex flex-col items-center gap-6 py-12 border-t border-white/5 bg-slate-950 font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-[0.1em] mt-auto">
                    <div className="flex flex-wrap justify-center gap-8 md:gap-12 mb-4 px-8">
                        <a className="text-slate-600 hover:text-cyan-400 transition-colors" href="#">Security Audit</a>
                        <a className="text-slate-600 hover:text-cyan-400 transition-colors" href="#">Privacy Matrix</a>
                        <a className="text-slate-600 hover:text-cyan-400 transition-colors" href="#">Terms of Intel</a>
                        <a className="text-slate-600 hover:text-cyan-400 transition-colors" href="#">Neural API</a>
                    </div>
                    <p className="text-slate-500 font-bold px-8 text-center tracking-widest">
                        © 2024 <span className="text-slate-200">ZAMARON PROTOCOL</span>. SECURE THE FRONTIER.
                    </p>
                </footer>}

            </main>
        </div>
    );
};

export default ScamDetectorTerminal;
