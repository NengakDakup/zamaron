import { useState } from 'react';
import AdminHeader from './AdminHeader';

export default function AuditLogs() {
    const logs = [
        { time: '00:18:32.364', user: 'SYS_ALERT', address: '0x1B881D584056C', mode: 'Automated Alert', risk: 'CRITICAL RISK', type: 'critical' },
        { time: '00:18:23.138', user: 'SYS_ALERT', address: '0x645B407DD03648', mode: 'Automated Alert', risk: 'CRITICAL RISK', type: 'critical' },
        { time: '00:17:55.894', user: 'SYS_ALERT', address: '0x7CCB212E68534', mode: 'Automated Alert', risk: 'CRITICAL RISK', type: 'critical' },
        { time: '00:17:05.426', user: 'SYS_ALERT', address: '0xA0B87DCB051DC', mode: 'Automated Alert', risk: 'CRITICAL RISK', type: 'critical' },
        { time: '00:16:59.333', user: 'SYS_ALERT', address: '0x2CF6C224631FC', mode: 'Automated Alert', risk: 'CRITICAL RISK', type: 'critical' },
        { time: '00:15:35.106', user: 'SYS_ALERT', address: '0xD826A4E936394', mode: 'Automated Alert', risk: 'CRITICAL RISK', type: 'critical' },
        { time: '00:15:23.673', user: 'SYS_ALERT', address: '0xFD01C8EAD2855E', mode: 'Automated Alert', risk: 'CRITICAL RISK', type: 'critical' },
        { time: '00:15:05.214', user: 'SYS_ALERT', address: '0xE225950AB6A8E', mode: 'Automated Alert', risk: 'CRITICAL RISK', type: 'critical' },
        { time: '00:14:50.722', user: 'SYS_ALERT', address: '0xE378E2D560CFA8', mode: 'Automated Alert', risk: 'CRITICAL RISK', type: 'critical' },
    ];

    const [isScrolled, setIsScrolled] = useState(false);
    const handleScroll = (e) => {
        setIsScrolled(e.target.scrollTop > 10);
    };

    return (
        <div className="flex-1 flex flex-col h-full min-w-0 relative z-10 overflow-hidden text-left select-none">

            {/* HEADER PANEL */}
            <AdminHeader isScrolled={isScrolled} searchPlaceholder="Search logs, addresses..." />

            {/* DATA CONTAINER AREA */}
            <div onScroll={handleScroll} className="flex-1 overflow-y-auto p-12 pt-32 space-y-6 box-border h-full">

                <div className="flex justify-between items-end w-full">
                    <div>
                        <h2 className="text-[48px] font-bold tracking-tight text-[#d6dcdf] font-['Sora'] leading-tight mb-2">Global Audit Logs</h2>
                        <div className="flex items-center gap-4">
                            <span className="text-[14px] font-['JetBrains_Mono'] text-[#79b8bd] bg-[#79b8bd]/8 px-3 py-1 rounded-full border border-[#79b8bd]/15 font-bold tracking-wider">LIVE_FEED</span>
                            <p className="text-[16px] text-[#9aa7a9]">Real-time smart contract intelligence stream.</p>
                        </div>
                    </div>
                    <div className="flex gap-4 shrink-0 items-center">
                        <button className="backdrop-blur-[20px] bg-white/[0.035] border border-white/[0.07] px-6 py-3 rounded-xl flex items-center gap-2 text-[#8fbfc2] font-['JetBrains_Mono'] text-[14px] font-bold tracking-[0.05em] uppercase hover:bg-white/[0.06] transition-all duration-200">
                            <span className="material-symbols-outlined text-base">download</span>
                            <span>Export CSV</span>
                        </button>
                        <button className="bg-[#5faeb3] text-[#102b2d] font-['JetBrains_Mono'] text-[14px] font-bold tracking-[0.05em] uppercase px-6 py-3 rounded-xl hover:bg-[#72bbc0] shadow-[0_0_12px_rgba(95,174,179,0.16)] transition-all duration-200">
                            Pause Stream
                        </button>
                    </div>
                </div>

                {/* MAIN TABLES BLOCK FRAMEWORK - Height extended cleanly to 540px with Gradient background definitions */}
                <div className="backdrop-blur-[20px] bg-gradient-to-br from-white/[0.045] to-transparent border border-white/[0.07] rounded-2xl flex flex-col h-[540px] overflow-hidden transition-all duration-300">
                    <div className="grid grid-cols-12 gap-4 px-8 py-5 border-b border-white/[0.07] bg-white/[0.025] font-['JetBrains_Mono'] text-[#84b7ba] uppercase tracking-widest text-xs font-bold w-full box-border">
                        <div className="col-span-2">Timestamp</div>
                        <div className="col-span-2">User ID</div>
                        <div className="col-span-4">Contract Address</div>
                        <div className="col-span-2">Scan Mode</div>
                        <div className="col-span-2 text-right">Threat Level</div>
                    </div>

                    <div className="flex-1 overflow-y-auto divide-y divide-white/[0.035] custom-feed-scroll">
                        {logs.map((log, index) => {
                            const isCritical = log.type === 'critical';

                            return (
                                <div
                                    key={index}
                                    className={`grid grid-cols-12 gap-4 px-8 py-4 items-center transition-all duration-300 w-full box-border ${isCritical
                                        ? 'bg-[rgba(109,45,49,0.08)] border-y border-y-[rgba(196,132,128,0.16)] hover:bg-[rgba(109,45,49,0.12)]'
                                        : 'hover:bg-white/[0.02]'
                                        }`}
                                >
                                    <div className={`col-span-2 font-['JetBrains_Mono'] text-sm ${isCritical ? 'text-[#c6928f]' : 'text-[#98a5a7]'}`}>{log.time}</div>
                                    <div className="col-span-2 font-['JetBrains_Mono'] text-sm text-[#c7cccf]">{log.user}</div>
                                    <div className="col-span-4 flex items-center gap-2 min-w-0">
                                        <span className="material-symbols-outlined text-lg shrink-0 text-[#bd8784]">warning</span>
                                        <span className="font-['JetBrains_Mono'] text-sm text-[#c7cccf] truncate tracking-tight">{log.address}</span>
                                    </div>
                                    <div className="col-span-2 text-sm italic text-[#929d9f]/70">{log.mode}</div>
                                    <div className="col-span-2 text-right shrink-0">
                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#bd8784]/20 bg-[#6d2d31]/25 text-[11px] font-bold uppercase tracking-wider text-[#c6928f]">
                                            <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70"></span>
                                            {log.risk}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="px-8 py-4 bg-[#12151b] border-t border-white/[0.06] flex justify-between items-center font-['JetBrains_Mono'] text-xs text-[#929d9f]/60 font-medium shrink-0">
                        <div className="flex gap-6">
                            <span>BUFFER: 5,122 Events Cached</span>
                            <span>THROUGHPUT: 42 Req/Sec</span>
                        </div>
                        <div className="flex items-center gap-2 font-semibold">
                            <span className="w-2 h-2 rounded-full bg-[#6eaaad]"></span>
                            <span className="text-[#79aeb1]">Sync State: Synchronized</span>
                        </div>
                    </div>
                </div>

                {/* LOWER GLASS BENTO BLOCKS - Re-engineered into complete True Glass Gradient values */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-2">

                    {/* Bento Card 1: Threat Vectors */}
                    <div className="backdrop-blur-[20px] bg-gradient-to-br from-white/[0.045] to-transparent border border-white/[0.07] rounded-2xl p-6 relative overflow-hidden group flex flex-col justify-between min-h-[180px] transition-all duration-300 hover:bg-white/[0.06]">
                        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-[#6eaaad] to-transparent opacity-0 group-hover:opacity-60 transition-opacity"></div>
                        <div>
                            <h4 className="font-['JetBrains_Mono'] font-bold text-sm text-[#84b7ba] tracking-wider uppercase flex items-center gap-2 mb-4">
                                <span className="material-symbols-outlined text-base">analytics</span>
                                <span>THREAT VECTORS</span>
                            </h4>
                            <div className="space-y-4">
                                <div>
                                    <div className="flex justify-between items-center text-sm mb-1.5">
                                        <span className="text-[#c7cccf] font-medium">Re-entrancy Attacks</span>
                                        <span className="font-['JetBrains_Mono'] text-[#c6928f] font-bold">42%</span>
                                    </div>
                                    <div className="w-full bg-white/[0.035] h-1 rounded-full overflow-hidden"><div className="bg-[#a96f6c] h-full rounded-full" style={{ width: '42%' }}></div></div>
                                </div>
                                <div>
                                    <div className="flex justify-between items-center text-sm mb-1.5">
                                        <span className="text-[#c7cccf] font-medium">Honeypot Logic</span>
                                        <span className="font-['JetBrains_Mono'] text-[#84b7ba] font-bold">18%</span>
                                    </div>
                                    <div className="w-full bg-white/[0.035] h-1 rounded-full overflow-hidden"><div className="bg-[#6eaaad] h-full rounded-full" style={{ width: '18%' }}></div></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bento Card 2: Cluster Activity Map (Increased Graphic Opacity) */}
                    <div className="backdrop-blur-[20px] bg-gradient-to-br from-white/[0.045] to-transparent border border-white/[0.07] rounded-2xl p-6 relative overflow-hidden group flex flex-col justify-between min-h-[180px] transition-all duration-300 hover:bg-white/[0.06]">
                        <div className="absolute inset-0 opacity-[0.08] pointer-events-none transition-opacity duration-300">
                            <img alt="Blockchain Visualization" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCA2bWqoRPe7R84UBm0a-7gxc_G5FaqRKV2eLErPTwejz3P0zN-CegNOM14WQzx2mcLhTtC693O0g5ZU0wFPkeMlegZApeM3cdqFQMDEJif26ef-BFZBxPnAN0_cNIbakToOmtGrgccG6JSK8nlKFXc0tb0a6NwtwElhviRlOvLQxi31AywDsbv0V1rc0Mfiw7F76WnYg8uJ6oREQKVKPynd4tUHbGn12IhpjZz0FXTzkN1wZGcDQ8S-pF48-yf4gNDOGrNk1NA5Sea" />
                        </div>
                        <div className="relative z-10">
                            <h4 className="font-['JetBrains_Mono'] font-bold text-sm text-[#84b7ba] tracking-wider uppercase flex items-center gap-2 mb-2">
                                <span className="material-symbols-outlined text-base">hub</span>
                                <span>CLUSTER ACTIVITY</span>
                            </h4>
                            <div className="flex flex-col items-center justify-center py-1">
                                <span className="text-[44px] font-bold tracking-tight text-[#c7cccf] font-['Sora'] leading-none">8.4k</span>
                                <span className="text-[11px] font-['JetBrains_Mono'] font-bold text-[#b9cacb]/50 tracking-widest mt-2 uppercase">ACTIVE SCANS / HOUR</span>
                            </div>
                        </div>
                        <button className="w-full backdrop-blur-md bg-white/5 border border-white/5 py-2.5 rounded-xl text-[11px] font-bold tracking-widest text-[#b9cacb] hover:text-white hover:bg-white/10 transition-all uppercase font-['JetBrains_Mono'] relative z-10">View Cluster Map</button>
                    </div>

                    {/* Bento Card 3: Security Overview */}
                    <div className="backdrop-blur-[20px] bg-gradient-to-br from-white/[0.045] to-transparent border border-white/[0.07] rounded-2xl p-6 relative overflow-hidden group flex flex-col justify-between min-h-[180px] transition-all duration-300 hover:bg-white/[0.06]">
                        <div>
                            <h4 className="font-['JetBrains_Mono'] font-bold text-sm text-[#84b7ba] tracking-wider uppercase flex items-center gap-2 mb-4">
                                <span className="material-symbols-outlined text-base">shield</span>
                                <span>SECURITY OVERVIEW</span>
                            </h4>
                            <div className="space-y-2.5">
                                <div className="flex items-center gap-3 p-2.5 bg-white/5 rounded-xl border border-white/5">
                                    <div className="w-8 h-8 rounded-lg bg-[#00dbe9]/10 flex items-center justify-center text-[#00dbe9] shrink-0"><span className="material-symbols-outlined text-lg">lock</span></div>
                                    <div>
                                        <p className="text-xs font-bold text-[#c7cccf] leading-tight">MFA Compliance</p>
                                        <p className="text-[11px] text-[#b9cacb]/60 mt-0.5">98.2% of admins</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 p-2.5 bg-white/5 rounded-xl border border-white/5">
                                    <div className="w-8 h-8 rounded-lg bg-[#b600f8]/10 flex items-center justify-center text-[#ebb2ff] shrink-0"><span className="material-symbols-outlined text-lg">visibility</span></div>
                                    <div>
                                        <p className="text-xs font-bold text-[#c7cccf] leading-tight">Detection Speed</p>
                                        <p className="text-[11px] text-[#b9cacb]/60 mt-0.5">0.04s Mean response</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
}
