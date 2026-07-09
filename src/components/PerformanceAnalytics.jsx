const assessments = [
    {
        title: 'Recursive Call Vulnerability Analysis',
        date: 'Oct 24, 2023',
        score: 98,
        icon: 'terminal',
        iconClass: 'bg-[#cf5cff]/20 text-[#cf5cff]'
    },
    {
        title: 'Liquidity Pool Re-entrancy Testing',
        date: 'Oct 21, 2023',
        score: 92,
        icon: 'token',
        iconClass: 'bg-[#00f0ff]/20 text-[#00f0ff]'
    },
    {
        title: 'DAO Governance Logic Integrity',
        date: 'Oct 18, 2023',
        score: 88,
        icon: 'gavel',
        iconClass: 'bg-[#8f0041]/20 text-[#8f0041]'
    }
];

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

function GlassPanel({ children, className = '' }) {
    return <div className={`border border-white/10 bg-white/[0.05] backdrop-blur-[20px] ${className}`}>{children}</div>;
}

export default function PerformanceAnalytics() {
    return (
        <>
        <main className="relative min-h-screen overflow-hidden px-4 pb-24 md:px-12 md:pt-8">
                <div className="absolute right-0 top-0 -z-0 h-[800px] w-[800px] rounded-full bg-[#cf5cff]/10 blur-[160px]" />
                <div className="absolute bottom-0 left-0 -z-0 h-[600px] w-[600px] rounded-full bg-[#00f0ff]/5 blur-[140px]" />

                <div className="relative z-10 mx-auto max-w-[1280px]">
                    <div className="mb-12">
                        <h2 className="mb-2 font-['Space_Grotesk'] text-[48px] leading-[52.8px] font-bold tracking-[-0.02em] text-white">Performance Analytics</h2>
                        <p className="max-w-2xl text-[16px] leading-[25.6px] text-slate-400">Deep-dive into your cybersecurity proficiency metrics. Monitor your progress through the elite ranks of the Zamaron Academy.</p>
                    </div>

                    <section className="mb-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
                        <GlassPanel className="group relative flex items-center gap-12 overflow-hidden rounded-xl p-6 lg:col-span-2">
                            <div className="absolute right-0 top-0 -z-0 h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px] transition-all duration-700 group-hover:bg-cyan-500/20" />
                            <div className="relative h-60 w-60 shrink-0">
                                <svg className="h-full w-full -rotate-90 overflow-visible" viewBox="0 0 220 220">
                                    <circle cx="110" cy="110" fill="none" r="100" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
                                    <circle cx="110" cy="110" fill="none" r="100" stroke="#00f0ff" strokeDasharray="628" strokeDashoffset="37.6" strokeLinecap="round" strokeWidth="12" style={{ filter: 'drop-shadow(0 0 8px #00f0ff)' }} />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="font-['Space_Grotesk'] text-5xl leading-none font-bold text-cyan-400 [text-shadow:0_0_10px_rgba(0,240,255,0.5)]">94</span>
                                    <span className="mt-1 font-['Space_Grotesk'] text-xs font-semibold tracking-widest text-slate-500 uppercase">Proficiency</span>
                                </div>
                            </div>

                            <div className="min-w-0 space-y-6">
                                <div>
                                    <div className="mb-2 flex items-center gap-2">
                                        <Icon className="!text-sm text-cyan-400">verified_user</Icon>
                                        <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-widest text-cyan-400 uppercase">Security Status: Elite</span>
                                    </div>
                                    <h3 className="mb-4 font-['Space_Grotesk'] text-[32px] leading-[38.4px] font-semibold tracking-[-0.01em] text-white">Master Level Proficiency</h3>
                                    <p className="leading-relaxed text-slate-400">Your analytical capabilities have surpassed 98% of enrolled cadets this quarter. You are currently on track for the <span className="text-cyan-400">Senior Audit Specialist</span> certification.</p>
                                </div>
                                <div className="grid grid-cols-3 gap-2 min-[1440px]:flex min-[1440px]:gap-8">
                                    {[['Global Rank', '#142'], ['XP Earned', '12,450'], ['Streaks', '24 Days']].map(([label, value], index) => (
                                        <div className={`${index > 0 ? 'border-l border-white/10 pl-3' : ''} min-w-0`} key={label}>
                                            <p className="mb-1 font-['Space_Grotesk'] text-xs font-semibold text-slate-500 uppercase">{label}</p>
                                            <p className="whitespace-nowrap font-['Space_Grotesk'] text-[18px] leading-[28.8px] font-medium tracking-[0.02em] text-white min-[1440px]:text-[24px] min-[1440px]:tracking-[0.05em]">{value}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </GlassPanel>

                        <GlassPanel className="flex flex-col items-center justify-center rounded-xl p-6">
                            <h4 className="mb-8 text-center font-['Space_Grotesk'] text-xs font-semibold tracking-widest text-slate-500 uppercase">Skill distribution Radar</h4>
                            <div className="relative flex aspect-square w-full items-center justify-center">
                                <svg className="h-full w-full max-w-[200px]" viewBox="0 0 100 100">
                                    <polygon fill="none" points="50,10 90,40 75,90 25,90 10,40" stroke="rgba(255,255,255,0.1)" strokeWidth=".5" />
                                    <polygon fill="none" points="50,30 70,45 62,70 38,70 30,45" stroke="rgba(255,255,255,0.1)" strokeWidth=".5" />
                                    {[[50, 10], [90, 40], [75, 90], [25, 90], [10, 40]].map(([x, y]) => <line key={`${x}-${y}`} stroke="rgba(255,255,255,0.1)" strokeWidth=".5" x1={x} x2="50" y1={y} y2="50" />)}
                                    <polygon fill="rgba(0,240,255,0.2)" points="50,15 85,42 70,85 35,75 18,38" stroke="#00f0ff" strokeWidth="1.5" />
                                </svg>
                                <span className="absolute top-0 font-['Space_Grotesk'] text-[9px] font-semibold tracking-tight text-white uppercase">Smart Contract Auditing</span>
                                <span className="absolute right-0 bottom-4 font-['Space_Grotesk'] text-[9px] font-semibold tracking-tight text-white uppercase">Rug Pull ID</span>
                                <span className="absolute bottom-4 left-0 font-['Space_Grotesk'] text-[9px] font-semibold tracking-tight text-white uppercase">DeFi Protocol Security</span>
                            </div>
                        </GlassPanel>
                    </section>

                    <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        <GlassPanel className="flex h-full flex-col rounded-xl p-6">
                            <div className="mb-6 flex items-start justify-between">
                                <div>
                                    <p className="mb-1 font-['Space_Grotesk'] text-xs font-semibold text-slate-500 uppercase">Detection Rate</p>
                                    <h4 className="font-['Space_Grotesk'] text-[24px] leading-[28.8px] font-medium tracking-[0.05em] text-white">98.2%</h4>
                                </div>
                                <div className="rounded bg-cyan-500/10 px-2 py-1 font-['Space_Grotesk'] text-[10px] font-semibold text-cyan-400">+2.4%</div>
                            </div>
                            <div className="flex min-h-[80px] flex-1 items-end gap-1">
                                {['h-1/4 bg-cyan-400/20', 'h-2/4 bg-cyan-400/30', 'h-1/3 bg-cyan-400/20', 'h-3/4 bg-cyan-400/40', 'h-full bg-cyan-400/50 shadow-[0_0_10px_rgba(0,240,255,0.4)]', 'h-5/6 bg-cyan-400/40', 'h-2/3 bg-cyan-400/30'].map((classes, index) => <div className={`flex-1 rounded-t-sm ${classes}`} key={index} />)}
                            </div>
                        </GlassPanel>

                        <GlassPanel className="flex h-full flex-col rounded-xl p-6">
                            <div className="mb-6 flex items-start justify-between">
                                <div>
                                    <p className="mb-1 font-['Space_Grotesk'] text-xs font-semibold text-slate-500 uppercase">Audit Accuracy</p>
                                    <h4 className="font-['Space_Grotesk'] text-[24px] leading-[28.8px] font-medium tracking-[0.05em] text-white">99.9%</h4>
                                </div>
                                <Icon className="text-cyan-400">check_circle</Icon>
                            </div>
                            <div className="space-y-3">
                                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                                    <div className="h-full w-[99.9%] bg-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.3)]" />
                                </div>
                                <p className="text-[11px] text-slate-500">Only 1 false negative recorded in last 50 assessments.</p>
                            </div>
                        </GlassPanel>

                        <GlassPanel className="flex h-full flex-col rounded-xl p-6">
                            <div className="mb-6 flex items-start justify-between">
                                <div>
                                    <p className="mb-1 font-['Space_Grotesk'] text-xs font-semibold text-slate-500 uppercase">Avg Mitigation Time</p>
                                    <h4 className="font-['Space_Grotesk'] text-[24px] leading-[28.8px] font-medium tracking-[0.05em] text-white">1.4m</h4>
                                </div>
                                <div className="rounded bg-[#cf5cff]/20 px-2 py-1 font-['Space_Grotesk'] text-[10px] font-semibold text-[#cf5cff]">-12s</div>
                            </div>
                            <div className="relative mt-2">
                                <div className="flex items-center gap-3">
                                    <div className="h-3 w-3 rounded-full bg-[#cf5cff] shadow-[0_0_8px_#cf5cff]" />
                                    <span className="font-['Space_Grotesk'] text-xs font-semibold text-slate-300 uppercase">Optimized Pathing</span>
                                </div>
                                <p className="mt-4 text-xs text-slate-400">Reduction achieved through the &apos;Logic Flow&apos; advanced module completion.</p>
                            </div>
                        </GlassPanel>
                    </div>

                    <section>
                        <div className="mb-8 flex items-center justify-between">
                            <h3 className="font-['Space_Grotesk'] text-[32px] leading-[38.4px] font-semibold tracking-[-0.01em] text-white">Assessment History</h3>
                            <button className="rounded border border-cyan-400/30 px-6 py-2 font-['Space_Grotesk'] text-xs font-semibold text-cyan-400 uppercase transition-all hover:bg-cyan-400/10" type="button">View All Results</button>
                        </div>
                        <GlassPanel className="overflow-x-auto rounded-xl">
                            <table className="w-full border-collapse text-left">
                                <thead className="border-b border-white/10 bg-white/5">
                                    <tr>
                                        {['Assessment Module', 'Date Completed', 'Proficiency Score', 'Action'].map((heading) => (
                                            <th className={`px-6 py-4 font-['Space_Grotesk'] text-xs font-semibold text-slate-400 uppercase ${heading === 'Action' ? 'text-right' : ''}`} key={heading}>{heading}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {assessments.map((assessment) => (
                                        <tr className="group transition-colors hover:bg-white/5" key={assessment.title}>
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-3">
                                                    <div className={`flex h-8 w-8 items-center justify-center rounded ${assessment.iconClass}`}><Icon className="!text-sm">{assessment.icon}</Icon></div>
                                                    <span className="font-medium text-white">{assessment.title}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5 text-sm text-slate-400">{assessment.date}</td>
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-2">
                                                    <div className="h-1 w-12 rounded-full bg-white/10"><div className="h-full rounded-full bg-cyan-400" style={{ width: `${assessment.score}%` }} /></div>
                                                    <span className="font-['Space_Grotesk'] text-sm font-medium tracking-[0.05em] text-cyan-400">{assessment.score}/100</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5 text-right">
                                                <button className="rounded bg-white/10 px-4 py-1.5 font-['Space_Grotesk'] text-[10px] font-semibold text-white uppercase opacity-60 transition-all group-hover:opacity-100" type="button">Review</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </GlassPanel>
                    </section>
                </div>
            </main>

            <button aria-label="New Audit Challenge" className="group fixed right-10 bottom-10 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-cyan-400 text-[#00363a] shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-transform hover:scale-110" type="button">
                <Icon filled className="!text-3xl">add</Icon>
                <span className="pointer-events-none absolute right-20 whitespace-nowrap rounded border border-cyan-400/50 bg-slate-900 px-4 py-2 font-['Space_Grotesk'] text-xs font-semibold tracking-widest text-cyan-400 uppercase opacity-0 transition-opacity group-hover:opacity-100">New Audit Challenge</span>
            </button>
        </>
    );
}
