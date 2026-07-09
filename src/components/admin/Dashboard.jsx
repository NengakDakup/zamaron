import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import AdminHeader from './AdminHeader';

export default function Dashboard() {
    const location = useLocation();
    const isNestedRoute = location.pathname !== '/dashboard';

    const [isScrolled, setIsScrolled] = useState(false);
    const handleScroll = (e) => {
        setIsScrolled(e.target.scrollTop > 10);
    };

    return (
        <AdminLayout>
            {isNestedRoute ? (
                <Outlet />
            ) : (
                <div className="flex-1 flex flex-col h-full min-w-0 relative z-10 overflow-hidden">
                    {/* HEADER PANEL */}
                    <AdminHeader isScrolled={isScrolled} searchPlaceholder="Search Node Clusters..." />

                    {/* WORKSPACE CONTENT CANVAS AREA */}
                    <div onScroll={handleScroll} className="flex-1 overflow-y-auto h-full custom-scrollbar">
                        <main className="p-12 pt-32 w-full max-w-full grid grid-cols-12 gap-6 box-border">
                            {/* ROW 1 CARD 1: System Vitality */}
                            <div className="col-span-12 lg:col-span-8 backdrop-blur-[20px] bg-white/[0.05] border border-white/10 rounded-xl p-8 relative overflow-hidden flex flex-col justify-between min-h-[400px] transition-all duration-300 hover:scale-[1.01] hover:bg-white/[0.08] hover:border-[#00f0ff]/30 hover:shadow-[0_0_25px_rgba(0,219,233,0.15)]">
                                <div
                                    className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#00f0ff]/50 to-transparent absolute left-0 opacity-40 animate-[scan_4s_linear_infinite]"
                                ></div>

                                <div className="flex justify-between items-start z-10 w-full">
                                    <div>
                                        <h2 className="text-[32px] font-semibold tracking-tight text-[#00f0ff] font-['Sora'] leading-[40px]">System Vitality</h2>
                                        <p className="text-[16px] text-[#b9cacb] leading-[24px] max-w-md mt-2 font-normal">Global infrastructure analysis reveals 99.9% uptime with optimal latency across all 24 regional nodes.</p>
                                    </div>
                                    <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full shrink-0">
                                        <span className="w-3 h-3 rounded-full bg-[#00dbe9] animate-[pulse-ring_2s_infinite]"></span>
                                        <span className="text-[14px] font-['JetBrains_Mono'] text-[#00dbe9] uppercase">Live Feed</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6 mt-12 z-10 w-full">
                                    <div>
                                        <div className="flex justify-between mb-2 text-[14px] font-['JetBrains_Mono'] text-[#b9cacb] uppercase">
                                            <span>CPU UTILIZATION</span>
                                            <span className="text-[#00dbe9]">42%</span>
                                        </div>
                                        <div className="h-12 flex items-end gap-1">
                                            {[20, 45, 30, 60, 40, 25, 55, 85].map((h, i) => (
                                                <div
                                                    key={i}
                                                    className={`flex-1 rounded-t-sm transition-all duration-300 cursor-pointer ${i === 3 || i === 7 ? 'bg-[#00dbe9]/40 hover:bg-[#00dbe9]/80' : 'bg-white/10 hover:bg-[#00dbe9]/50'}`}
                                                    style={{ height: `${h}%` }}
                                                ></div>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex justify-between mb-2 text-[14px] font-['JetBrains_Mono'] text-[#b9cacb] uppercase">
                                            <span>MEMORY LOAD</span>
                                            <span className="text-[#ebb2ff]">68%</span>
                                        </div>
                                        <div className="h-12 flex items-end gap-1">
                                            {[60, 50, 75, 40, 90, 35, 45, 20].map((h, i) => (
                                                <div
                                                    key={i}
                                                    className={`flex-1 rounded-t-sm transition-all duration-300 cursor-pointer ${i === 2 || i === 4 ? 'bg-[#ebb2ff]/40 hover:bg-[#ebb2ff]/80' : 'bg-white/10 hover:bg-[#ebb2ff]/50'}`}
                                                    style={{ height: `${h}%` }}
                                                ></div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="absolute -right-20 -bottom-20 w-80 h-80 opacity-20 pointer-events-none">
                                    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M44.7,-76.4C58.1,-69.2,69.2,-58.1,76.4,-44.7C83.7,-31.3,87.1,-15.7,85.6,-0.9C84,13.9,77.5,27.8,69.2,40.1C60.9,52.4,50.8,63,38.6,71.1C26.4,79.2,12.2,84.7,-1.8,87.8C-15.8,90.9,-31.6,91.6,-45.1,85.5C-58.6,79.4,-69.8,66.5,-77.3,52.2C-84.8,37.9,-88.6,22.2,-89.1,6.5C-89.6,-9.2,-86.8,-24.9,-79.8,-38.7C-72.8,-52.5,-61.6,-64.4,-48.3,-71.7C-35,-79,-19.6,-81.7,-2.1,-78.1C15.4,-74.5,31.3,-83.6,44.7,-76.4Z" fill="#00dbe9" transform="translate(100 100)"></path>
                                    </svg>
                                </div>
                            </div>

                            {/* ROW 1 CARD 2: Active Global Users */}
                            <div className="col-span-12 md:col-span-6 lg:col-span-4 backdrop-blur-[20px] bg-white/[0.05] border border-white/10 rounded-xl p-8 flex flex-col justify-between group transition-all duration-300 hover:scale-[1.01] hover:bg-white/[0.08] hover:border-[#00f0ff]/30 hover:shadow-[0_0_25px_rgba(0,219,233,0.15)]">
                                <div className="flex justify-between items-center w-full">
                                    <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-[#00dbe9] transition-all">
                                        <span className="material-symbols-outlined text-[#00dbe9]">group</span>
                                    </div>
                                    <span className="text-[14px] font-['JetBrains_Mono'] text-[#b9cacb]">+12% vs LW</span>
                                </div>
                                <div className="py-2">
                                    <h3 className="text-[48px] font-bold tracking-tight text-[#e1e2eb] font-['Sora'] leading-[56px]">14.2k</h3>
                                    <p className="text-[16px] text-[#b9cacb] font-['Geist']">Active Global Users</p>
                                </div>
                                <div className="flex items-center -space-x-3 overflow-hidden w-full">
                                    <img alt="User 1" className="w-8 h-8 rounded-full border-2 border-[#10131a] object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" />
                                    <img alt="User 2" className="w-8 h-8 rounded-full border-2 border-[#10131a] object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" />
                                    <img alt="User 3" className="w-8 h-8 rounded-full border-2 border-[#10131a] object-cover" src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=100&q=80" />
                                    <div className="w-8 h-8 rounded-full border-2 border-[#10131a] bg-[#272a31] flex items-center justify-center text-[10px] font-bold">+2.1k</div>
                                </div>
                            </div>

                            {/* ROW 2 CARD 1: Real-time Telemetry */}
                            <div className="col-span-12 md:col-span-6 lg:col-span-4 backdrop-blur-[20px] bg-white/[0.05] border border-white/10 rounded-xl p-8 flex flex-col justify-between min-h-[340px] relative before:content-[''] before:absolute before:left-0 before:top-6 before:bottom-6 before:w-[4px] before:bg-[#b600f8] transition-all duration-300 hover:scale-[1.01] hover:bg-white/[0.08] hover:border-white/20 hover:shadow-[0_0_25px_rgba(182,0,248,0.15)]">
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="material-symbols-outlined text-[#ebb2ff] text-sm">query_stats</span>
                                        <span className="text-[14px] font-['JetBrains_Mono'] text-[#b9cacb] uppercase">Real-time Telemetry</span>
                                    </div>
                                    <h3 className="text-[48px] font-bold text-[#e1e2eb] font-['Sora'] leading-[56px]">89k</h3>
                                    <p className="text-[16px] text-[#b9cacb]">Blockchain Scans / Hour</p>
                                </div>

                                <div className="mt-8 flex items-end gap-1 h-24 overflow-hidden w-full">
                                    <div className="w-full h-full relative flex items-end gap-1">
                                        {[40, 60, 55, 80, 45, 95, 70, 30].map((h, idx) => (
                                            <div
                                                key={idx}
                                                className={`flex-1 rounded-t transition-all duration-300 ${idx === 5 ? 'bg-[#b600f8]' : 'bg-[#b600f8]/40'}`}
                                                style={{ height: `${h}%` }}
                                            ></div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* ROW 2 CARD 2: Regional Node Clusters */}
                            <div className="col-span-12 lg:col-span-8 backdrop-blur-[20px] bg-white/[0.05] border border-white/10 rounded-xl p-8 flex flex-col justify-between transition-all duration-300 hover:scale-[1.005] hover:bg-white/[0.08] hover:border-white/20 hover:shadow-[0_0_25px_rgba(255,255,255,0.05)]">
                                <div className="flex justify-between items-center mb-8 w-full">
                                    <h3 className="text-[24px] font-semibold tracking-tight text-[#e1e2eb] font-['Sora'] leading-[32px]">Regional Node Clusters</h3>
                                    <button className="text-[#00dbe9] text-[16px] font-bold flex items-center gap-2 hover:underline">
                                        Manage All Nodes <span className="material-symbols-outlined">arrow_forward</span>
                                    </button>
                                </div>

                                <div className="space-y-4 flex-1 w-full flex flex-col justify-center">
                                    {[
                                        { name: 'ZAM-NA-01 (N. Virginia)', up: '99.99%', lat: '12ms', status: 'HEALTHY', type: 'ok' },
                                        { name: 'ZAM-EU-04 (Frankfurt)', up: '99.85%', lat: '45ms', status: 'HEALTHY', type: 'ok' },
                                        { name: 'ZAM-AS-02 (Singapore)', up: '97.40%', lat: '180ms', status: 'THROTTLING', type: 'alert' }
                                    ].map((node, index) => (
                                        <div key={index} className="group flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all cursor-pointer w-full">
                                            <div className="flex items-center gap-4">
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${node.type === 'ok' ? 'bg-[#00dbe9]/10 text-[#00dbe9]' : 'bg-[#b600f8]/10 text-[#b600f8]'}`}>
                                                    <span className="material-symbols-outlined">{node.type === 'ok' ? 'dns' : 'report_problem'}</span>
                                                </div>
                                                <div>
                                                    <p className="text-[16px] font-bold text-[#e1e2eb]">{node.name}</p>
                                                    <p className="text-[14px] font-['JetBrains_Mono'] text-[#b9cacb]">Uptime: {node.up} • Latency: {node.lat}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-8 shrink-0">
                                                <div className="hidden md:block">
                                                    <div className="flex items-center gap-2">
                                                        <div className={`w-2 h-2 rounded-full ${node.type === 'ok' ? 'bg-[#00dbe9]' : 'bg-[#b600f8] shadow-[0_0_8px_rgba(182,0,248,0.8)] animate-pulse'}`}></div>
                                                        <span className={`text-[14px] font-['JetBrains_Mono'] uppercase ${node.type === 'ok' ? 'text-[#00dbe9]' : 'text-[#b600f8]'}`}>{node.status}</span>
                                                    </div>
                                                </div>
                                                <span className="material-symbols-outlined text-[#b9cacb] group-hover:text-[#00f0ff] transition-all">chevron_right</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* ROW 3: Live Transactions (TEXT RECORDS RESTORED WITH IDENTICAL HOVER & STRUCTURAL WIDTH ACCENTS) */}
                            <div className="col-span-12 md:col-span-6 lg:col-span-4 backdrop-blur-[20px] bg-white/[0.05] border border-white/10 rounded-xl p-8 flex flex-col justify-between min-h-[340px] relative before:content-[''] before:absolute before:left-0 before:top-6 before:bottom-6 before:w-[4px] before:bg-[#00f0ff] transition-all duration-300 hover:scale-[1.01] hover:bg-white/[0.08] hover:border-white/20 hover:shadow-[0_0_25px_rgba(0,240,255,0.15)] text-left">
                                <div>
                                    <div className="flex items-center justify-between mb-6 w-full">
                                        <h3 className="text-[18px] font-bold text-[#e1e2eb] font-['Sora']">Live Transactions</h3>
                                        <span className="text-[10px] font-['JetBrains_Mono'] bg-white/5 px-2 py-1 rounded text-[#b9cacb]">JETBRAINS MONO</span>
                                    </div>
                                    <div className="space-y-4 font-['JetBrains_Mono'] text-xs">
                                        {[
                                            { hash: '0x8a72...9f41', time: '12:04:31', value: '4.821 ETH', risk: 'SAFE', type: 'good' },
                                            { hash: '0x12b5...33e9', time: '12:04:28', value: '12,400 USDT', risk: 'HIGH RISK', type: 'bad' },
                                            { hash: '0xcc41...77b1', time: '12:04:22', value: '0.15 BTC', risk: 'SAFE', type: 'good' },
                                            { hash: '0xd9e0...5200', time: '12:04:15', value: '24,192 MATIC', risk: 'SAFE', type: 'good' }
                                        ].map((tx, idx) => (
                                            <div key={idx} className="flex flex-col gap-1 border-b border-white/5 pb-3 last:border-0 last:pb-0">
                                                <div className="flex justify-between">
                                                    <span className="text-[#00dbe9]">{tx.hash}</span>
                                                    <span className="text-[#b9cacb]">{tx.time}</span>
                                                </div>
                                                <div className="flex justify-between items-center mt-0.5">
                                                    <span className="text-[16px] text-[#e1e2eb] font-sans font-medium">{tx.value}</span>
                                                    <div className="flex items-center gap-1">
                                                        <span className={`w-1.5 h-1.5 rounded-full ${tx.type === 'good' ? 'bg-[#00dbe9]' : 'bg-[#ffb4ab] shadow-[0_0_8px_#ffb4ab]'}`}></span>
                                                        <span className={`text-[10px] font-bold ${tx.type === 'good' ? 'text-[#00dbe9]' : 'text-[#ffb4ab]'}`}>{tx.risk}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* ROW 4: Bottom Triple Footer Row */}
                            <div className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6">

                                {/* Neural Connection: Alpha */}
                                <div className="backdrop-blur-[20px] bg-white/[0.05] border border-white/10 rounded-xl p-6 relative overflow-hidden group min-h-[180px] flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] hover:bg-white/[0.08] hover:border-[#00f0ff]/30 hover:shadow-[0_0_25px_rgba(0,219,233,0.15)]">
                                    <div className="[background-image:radial-gradient(circle_at_2px_2px,rgba(0,219,233,0.05)_1px,transparent_0)] [background-size:32px_32px] absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity"></div>
                                    <div className="relative z-10">
                                        <div className="flex items-center gap-2 mb-4">
                                            <span className="material-symbols-outlined text-[#00dbe9]">hub</span>
                                            <h4 className="font-bold text-[#e1e2eb]">Neural Connection: Alpha</h4>
                                        </div>
                                        <p className="text-xs text-[#b9cacb] leading-relaxed">Cross-referencing global database for malicious wallet patterns. 421 nodes analyzed in last cycle.</p>
                                    </div>
                                    <div className="flex justify-between items-end relative z-10 mt-4">
                                        <div className="text-[24px] font-bold text-[#00f0ff] font-['Sora'] leading-none">72ms</div>
                                        <div className="text-[10px] px-2 py-1 rounded bg-[#00dbe9]/10 text-[#00dbe9] border border-[#00dbe9]/20 font-['JetBrains_Mono']">OPTIMAL</div>
                                    </div>
                                </div>

                                {/* Neural Connection: Beta */}
                                <div className="backdrop-blur-[20px] bg-white/[0.05] border border-white/10 rounded-xl p-6 relative overflow-hidden group min-h-[180px] flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] hover:bg-white/[0.08] hover:border-[#ebb2ff]/30 hover:shadow-[0_0_25px_rgba(235,178,255,0.15)]">
                                    <div className="[background-image:radial-gradient(circle_at_2px_2px,rgba(0,219,233,0.05)_1px,transparent_0)] [background-size:32px_32px] absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity"></div>
                                    <div className="relative z-10">
                                        <div className="flex items-center gap-2 mb-4">
                                            <span className="material-symbols-outlined text-[#ebb2ff]">polyline</span>
                                            <h4 className="font-bold text-[#e1e2eb]">Neural Connection: Beta</h4>
                                        </div>
                                        <p className="text-xs text-[#b9cacb] leading-relaxed">Analyzing peer-to-peer liquidity movements for anomalous behavior. Monitoring 1.2M transactions.</p>
                                    </div>
                                    <div className="flex justify-between items-end relative z-10 mt-4">
                                        <div className="text-[24px] font-bold text-[#ebb2ff] font-['Sora'] leading-none">142ms</div>
                                        <div className="text-[10px] px-2 py-1 rounded bg-[#ebb2ff]/10 text-[#ebb2ff] border border-[#ebb2ff]/20 font-['JetBrains_Mono']">MODERATE</div>
                                    </div>
                                </div>

                                {/* Threat Mitigation */}
                                <div className="backdrop-blur-[20px] bg-white/[0.05] border border-white/10 rounded-xl p-6 relative overflow-hidden group min-h-[180px] flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] hover:bg-white/[0.08] hover:border-[#00f0ff]/30 hover:shadow-[0_0_25px_rgba(0,219,233,0.15)]">
                                    <div className="[background-image:radial-gradient(circle_at_2px_2px,rgba(0,219,233,0.05)_1px,transparent_0)] [background-size:32px_32px] absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity"></div>
                                    <div className="relative z-10">
                                        <div className="flex items-center gap-2 mb-4">
                                            <span className="material-symbols-outlined text-[#00dbe9]">security_update_good</span>
                                            <h4 className="font-bold text-[#e1e2eb]">Threat Mitigation</h4>
                                        </div>
                                        <p className="text-xs text-[#b9cacb] leading-relaxed">Auto-blocking confirmed fraudulent endpoints across all regional gateway clusters.</p>
                                    </div>
                                    <div className="flex justify-between items-end relative z-10 mt-4">
                                        <div className="text-[24px] font-bold text-[#00f0ff] font-['Sora'] leading-none">Active</div>
                                        <div className="text-[10px] px-2 py-1 rounded bg-[#00dbe9]/10 text-[#00dbe9] border border-[#00dbe9]/20 font-['JetBrains_Mono']">PROTECTING</div>
                                    </div>
                                </div>

                            </div>

                        </main>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
