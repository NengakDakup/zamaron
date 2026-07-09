import { Link } from 'react-router-dom';

const Support = () => {
    return (
        <div className="bg-[#10131a] text-[#e1e2eb] antialiased min-h-screen bg-particles relative overflow-x-hidden flex font-['Geist'] text-[16px] leading-[24px] selection:bg-[#00f0ff]/30 selection:text-[#00f0ff]">

            {/* Main Content Canvas */}
            <main className="flex-1 p-[48px] w-full max-w-[1280px] mx-auto">

                {/* Search Section */}
                <section className="mb-16 text-center max-w-3xl mx-auto">
                    <h1 className="font-['Sora'] text-[48px] leading-[56px] tracking-[-0.02em] font-bold mb-8 text-[#e1e2eb]">
                        How can we protect you today?
                    </h1>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <span className="material-symbols-outlined text-[#849495] group-focus-within:text-[#00f0ff] transition-colors" style={{ fontSize: '24px' }}>search</span>
                        </div>
                        <input
                            className="w-full glass-panel rounded-xl py-4 pl-12 pr-4 font-['Geist'] text-[18px] text-[#e1e2eb] placeholder-[#849495] focus:outline-none focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff]/50 transition-all bg-[#10131a]/40 hover:bg-[#10131a]/60"
                            placeholder="Search documentation, API refs, or ticket ID..."
                            type="text"
                        />
                        <div className="absolute inset-y-0 right-0 pr-2 flex items-center">
                            <span className="font-['JetBrains_Mono'] text-[10px] font-medium tracking-[0.05em] text-[#849495] border border-white/10 rounded px-2 py-1 bg-white/5">
                                ⌘ K
                            </span>
                        </div>
                    </div>
                </section>

                {/* Category Grid */}
                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    <Link className="glass-panel rounded-xl p-6 hover-glass transition-all group flex flex-col items-start gap-4" to="/dashboard">
                        <div className="w-12 h-12 rounded-lg bg-[#00f0ff]/10 border border-[#00f0ff]/20 flex items-center justify-center text-[#00f0ff] group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>rocket_launch</span>
                        </div>
                        <div>
                            <h3 className="font-['Sora'] text-[24px] leading-[32px] font-semibold text-[#e1e2eb] mb-2">Getting Started</h3>
                            <p className="font-['Geist'] text-[16px] text-[#b9cacb]">Wallet setup and initial platform onboarding protocols.</p>
                        </div>
                    </Link>

                    <Link className="glass-panel rounded-xl p-6 hover-glass transition-all group flex flex-col items-start gap-4" to="/scan">
                        <div className="w-12 h-12 rounded-lg bg-[#b600f8]/10 border border-[#b600f8]/20 flex items-center justify-center text-[#b600f8] group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>api</span>
                        </div>
                        <div>
                            <h3 className="font-['Sora'] text-[24px] leading-[32px] font-semibold text-[#e1e2eb] mb-2">Scanner API</h3>
                            <p className="font-['Geist'] text-[16px] text-[#b9cacb]">Integration endpoints for threat detection and forensic feeds.</p>
                        </div>
                    </Link>

                    <Link className="glass-panel rounded-xl p-6 hover-glass transition-all group flex flex-col items-start gap-4" to="/courses">
                        <div className="w-12 h-12 rounded-lg bg-[#ffccd6]/10 border border-[#ffccd6]/20 flex items-center justify-center text-[#ffccd6] group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>menu_book</span>
                        </div>
                        <div>
                            <h3 className="font-['Sora'] text-[24px] leading-[32px] font-semibold text-[#e1e2eb] mb-2">Academy Access</h3>
                            <p className="font-['Geist'] text-[16px] text-[#b9cacb]">Cybersecurity modules and advanced learning pathways.</p>
                        </div>
                    </Link>

                    <Link className="glass-panel rounded-xl p-6 hover-glass transition-all group flex flex-col items-start gap-4" to="/billing">
                        <div className="w-12 h-12 rounded-lg bg-[#849495]/10 border border-[#849495]/20 flex items-center justify-center text-[#e1e2eb] group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>receipt_long</span>
                        </div>
                        <div>
                            <h3 className="font-['Sora'] text-[24px] leading-[32px] font-semibold text-[#e1e2eb] mb-2">Billing</h3>
                            <p className="font-['Geist'] text-[16px] text-[#b9cacb]">Subscription tiers, invoice history, and node usage.</p>
                        </div>
                    </Link>
                </section>

                {/* Recent Tickets Table */}
                <section className="glass-panel rounded-xl overflow-hidden mb-16">
                    <div className="p-6 border-b border-white/10 flex justify-between items-center bg-[#10131a]/20">
                        <h2 className="font-['Sora'] text-[32px] leading-[40px] font-semibold text-[#e1e2eb]">Recent Tickets</h2>
                        <button className="font-['JetBrains_Mono'] text-[14px] font-medium tracking-[0.05em] text-[#00f0ff] hover:text-[#00dbe9] flex items-center gap-2">
                            View All <span className="material-symbols-outlined text-[16px]" style={{ fontSize: '16px' }}>arrow_forward</span>
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left font-['JetBrains_Mono'] text-[14px] tracking-[0.05em] text-[#b9cacb]">
                            <thead className="bg-[#10131a]/30">
                                <tr>
                                    <th className="px-6 py-4 font-normal text-[#849495]">Ticket ID</th>
                                    <th className="px-6 py-4 font-normal text-[#849495]">Subject</th>
                                    <th className="px-6 py-4 font-normal text-[#849495]">Status</th>
                                    <th className="px-6 py-4 font-normal text-[#849495]">Last Updated</th>
                                    <th className="px-6 py-4 font-normal text-[#849495] text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="data-stream-line hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4">#TX-9021</td>
                                    <td className="px-6 py-4 text-[#e1e2eb]">API Rate Limit Expansion</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center gap-2 px-2 py-1 rounded bg-[#00f0ff]/10 border border-[#00f0ff]/20 text-[#00f0ff] text-[12px]">
                                            <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] neon-glow"></span> Open
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">10 mins ago</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-[#849495] hover:text-[#00f0ff] transition-colors">
                                            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>visibility</span>
                                        </button>
                                    </td>
                                </tr>

                                <tr className="data-stream-line hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4">#TX-8842</td>
                                    <td className="px-6 py-4 text-[#e1e2eb]">False Positive Node Report</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center gap-2 px-2 py-1 rounded bg-[#849495]/10 border border-[#849495]/20 text-[#849495] text-[12px]">
                                            <span className="w-1.5 h-1.5 rounded-full bg-[#849495]"></span> Closed
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">2 days ago</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-[#849495] hover:text-[#00f0ff] transition-colors">
                                            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>visibility</span>
                                        </button>
                                    </td>
                                </tr>

                                <tr className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4">#TX-8710</td>
                                    <td className="px-6 py-4 text-[#e1e2eb]">Wallet Connection Error</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center gap-2 px-2 py-1 rounded bg-[#849495]/10 border border-[#849495]/20 text-[#849495] text-[12px]">
                                            <span className="w-1.5 h-1.5 rounded-full bg-[#849495]"></span> Closed
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">5 days ago</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-[#849495] hover:text-[#00f0ff] transition-colors">
                                            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>visibility</span>
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>

            {/* Floating Action Button */}
            <button className="fixed bottom-12 right-12 w-16 h-16 rounded-full glass-modal flex items-center justify-center text-[#00f0ff] hover:scale-110 transition-transform neon-glow z-50 group">
                <span className="material-symbols-outlined group-hover:rotate-90 transition-transform duration-300" style={{ fontSize: '32px' }}>add</span>
            </button>

        </div>
    );
};

export default Support;
