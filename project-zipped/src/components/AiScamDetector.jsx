import { useState } from 'react';
import { Link } from 'react-router-dom';

const navigation = [
    { label: 'Dashboard', icon: 'dashboard', to: '/dashboard' },
    { label: 'Scam Detector', icon: 'security', active: true, to: '/ai-scam-detector' },
    { label: 'Course Library', icon: 'school', to: '/courses' },
    { label: 'Risk Reports', icon: 'analytics', to: '/risk-report' },
    { label: 'Settings', icon: 'settings', to: '/profile' }
];

const initialThreats = [
    { time: 'Just now', target: '0x71C...976F', risk: 'Critical', kind: 'critical' },
    { time: '2m ago', target: 'solana-airdrop-claim.net', risk: 'Elevated', kind: 'elevated' },
    { time: '5m ago', target: '0x1f9...B421', risk: 'Safe', kind: 'safe' }
];

const history = [
    { icon: 'description', target: '0x4B2...19A', date: 'Yesterday', status: 'Clean', safe: true },
    { icon: 'language', target: 'eth-staking.pro', date: 'Oct 12', status: 'Flagged', safe: false }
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

export default function AiScamDetector({ embedded = false }) {
    const [query, setQuery] = useState('');
    const [threats, setThreats] = useState(initialThreats);

    const runScan = () => {
        const target = query.trim();
        if (!target) return;
        setThreats((current) => [
            { time: 'Just now', target, risk: 'Analyzing', kind: 'elevated' },
            ...current
        ]);
        setQuery('');
    };

    return (
        <div className={`relative w-full overflow-y-auto overflow-x-hidden bg-[#111225] font-['Manrope'] text-[#e1e0fb] selection:bg-[#00f0ff] selection:text-[#006970] md:overflow-hidden ${embedded ? 'h-full flex flex-1 flex-col' : 'h-screen'}`}>
            <div className="fixed inset-0 z-0 bg-[#111225]" />
            <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top,rgba(39,40,61,0.4),#111225_55%,#111225)] opacity-80" />
            <div className="pointer-events-none fixed inset-0 z-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] [background-size:40px_40px]" />

            {!embedded && <nav className="fixed left-0 top-0 z-40 hidden h-full w-64 flex-col border-r border-white/10 bg-slate-950/60 shadow-2xl backdrop-blur-2xl md:flex">
                <div className="border-b border-white/5 px-6 py-8">
                    <h1 className="font-['Space_Grotesk'] text-xl font-black tracking-tighter text-cyan-400">ZAMARON</h1>
                    <p className="mt-1 font-['Space_Grotesk'] text-[12px] leading-none font-semibold uppercase tracking-widest text-[#849495]">Elite Access</p>
                </div>
                <div className="flex-1 space-y-2 overflow-y-auto py-6">
                    {navigation.map((item) => (
                        <Link
                            key={item.label}
                            to={item.to}
                            className={`flex items-center gap-3 px-6 py-4 text-[16px] leading-[1.6] transition-all ${item.active
                                ? 'translate-x-1 border-r-4 border-cyan-400 bg-cyan-500/10 text-cyan-400 shadow-[inset_0_0_20px_rgba(0,240,255,0.05)]'
                                : 'text-slate-500 hover:bg-white/5 hover:text-cyan-200'
                                }`}
                        >
                            <Icon filled={item.active}>{item.icon}</Icon>
                            {item.label}
                        </Link>
                    ))}
                </div>
            </nav>}

            {!embedded && <nav className="fixed top-0 z-50 flex h-20 w-full items-center justify-between border-b border-white/10 bg-slate-950/40 px-6 shadow-[0_0_20px_rgba(0,240,255,0.1)] backdrop-blur-xl md:hidden">
                <div className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text font-['Space_Grotesk'] text-2xl font-bold tracking-tighter text-transparent">ZAMARON</div>
                <button aria-label="Open menu" className="p-2 text-cyan-400"><Icon>menu</Icon></button>
            </nav>}

            <main className={`relative z-10 mx-auto flex max-w-[1280px] flex-col px-6 pb-16 md:gap-6 md:overflow-hidden md:py-6 ${embedded ? 'flex-1 w-full gap-8 pt-8' : 'gap-16 pt-24 min-h-screen md:h-screen md:min-h-0 md:pl-72'}`}>
                <section className="relative mt-12 flex flex-col items-center space-y-8 text-center md:mt-0 md:shrink-0 md:space-y-3">
                    <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00f0ff]/10 blur-[120px]" />
                    <h2 className="font-['Space_Grotesk'] text-[48px] leading-[1.1] font-bold tracking-[-0.02em] text-[#dbfcff] drop-shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                        Neural <span className="bg-gradient-to-r from-[#00f0ff] to-[#cf5cff] bg-clip-text text-transparent">Scam Detector</span>
                    </h2>
                    <p className="max-w-2xl text-[16px] leading-[1.6] text-[#b9cacb]">
                        Deploy advanced heuristics to analyze smart contracts, wallet addresses, and domains for malicious signatures.
                    </p>

                    <div className="group relative mt-8 w-full max-w-3xl md:mt-2">
                        <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-[#00f0ff] to-[#cf5cff] opacity-20 blur transition duration-500 group-hover:opacity-40" />
                        <div className="relative flex items-center rounded-xl border border-white/10 bg-[#27283d]/60 p-2 shadow-2xl backdrop-blur-[40px]">
                            <Icon className="ml-4 mr-2 text-[#849495]">search</Icon>
                            <input
                                value={query}
                                onChange={(event) => setQuery(event.target.value)}
                                onKeyDown={(event) => {
                                    if (event.key === 'Enter') runScan();
                                }}
                                className="flex-1 border-none bg-transparent py-4 text-[16px] leading-[1.6] outline-none placeholder:text-[#849495]/70 md:py-3"
                                placeholder="Enter Contract Address, Domain, or Wallet ID..."
                                type="text"
                            />
                            <button
                                onClick={runScan}
                                className="flex items-center gap-2 rounded-lg border border-[#00f0ff]/50 bg-[#00f0ff]/10 px-8 py-4 font-['Space_Grotesk'] text-[12px] leading-none font-semibold uppercase tracking-[0.1em] text-[#00f0ff] transition-all duration-300 hover:bg-[#00f0ff] hover:text-[#006970] hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] md:py-3"
                            >
                                <Icon className="!text-[18px]">radar</Icon>
                                Scan Now
                            </button>
                        </div>
                    </div>
                </section>

                <div className="mt-8 grid grid-cols-1 gap-6 md:mt-0 lg:min-h-0 lg:flex-1 lg:grid-cols-12">
                    <section className="flex flex-col gap-6 lg:col-span-8 lg:min-h-0">
                        <div className="flex items-center justify-between">
                            <h3 className="flex items-center gap-3 font-['Space_Grotesk'] text-[32px] leading-[1.2] font-semibold tracking-[-0.01em] text-[#dbfcff]">
                                <Icon filled className="text-[#ffb4ab]">warning</Icon>
                                Global Threat Feed
                            </h3>
                            <span className="flex items-center gap-2 rounded-full border border-[#00f0ff]/20 bg-[#00f0ff]/10 px-3 py-1 font-['Space_Grotesk'] text-[12px] leading-none font-semibold uppercase tracking-[0.1em] text-[#00f0ff]">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-[#00f0ff] shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
                                Live
                            </span>
                        </div>

                        <div className="flex h-[500px] flex-col overflow-hidden rounded-xl border border-white/5 bg-[#323348]/40 backdrop-blur-[20px] lg:h-auto lg:min-h-0 lg:flex-1">
                            <div className="grid grid-cols-12 gap-4 border-b border-white/5 bg-[#323348]/80 px-6 py-4 font-['Space_Grotesk'] text-[12px] leading-none font-semibold uppercase tracking-wider text-[#849495]">
                                <div className="col-span-2">Time</div>
                                <div className="col-span-6">Target Hash / Domain</div>
                                <div className="col-span-2">Risk</div>
                                <div className="col-span-2 text-right">Status</div>
                            </div>
                            <div className="custom-feed-scroll flex-1 space-y-2 overflow-y-auto p-4">
                                {threats.map((threat, index) => {
                                    const critical = threat.kind === 'critical';
                                    const elevated = threat.kind === 'elevated';
                                    return (
                                        <button
                                            key={`${threat.target}-${index}`}
                                            className={`group grid w-full grid-cols-12 items-center gap-4 rounded-lg border p-4 text-left transition-colors ${critical
                                                ? 'border-[#ffb4ab]/10 bg-[#ffb4ab]/5 hover:bg-[#ffb4ab]/10'
                                                : 'border-white/5 bg-white/5 hover:bg-white/10'
                                                }`}
                                        >
                                            <div className="col-span-2 text-[16px] leading-[1.6] text-[#b9cacb]">{threat.time}</div>
                                            <div className="col-span-6 truncate font-mono text-[16px] leading-[1.6] text-[#e1e0fb]">{threat.target}</div>
                                            <div className="col-span-2">
                                                <span className={`rounded border px-2 py-1 font-['Space_Grotesk'] text-[12px] leading-none font-semibold tracking-[0.1em] ${critical
                                                    ? 'border-[#ffb4ab]/30 bg-[#ffb4ab]/10 text-[#ffb4ab] drop-shadow-[0_0_5px_rgba(255,180,171,0.5)]'
                                                    : elevated
                                                        ? 'border-[#cf5cff]/30 bg-[#cf5cff]/10 text-[#cf5cff]'
                                                        : 'border-[#00f0ff]/30 bg-[#00f0ff]/10 text-[#00f0ff]'
                                                    }`}>
                                                    {threat.risk}
                                                </span>
                                            </div>
                                            <div className={`col-span-2 flex justify-end ${critical ? 'text-[#ffb4ab]' : 'text-[#b9cacb]'}`}>
                                                <Icon className="transition-transform group-hover:translate-x-1">arrow_forward</Icon>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    <aside className="flex flex-col gap-6 lg:col-span-4 lg:min-h-0">
                        <section className="relative overflow-hidden rounded-xl border border-white/5 bg-[#323348]/40 p-6 backdrop-blur-[20px] lg:p-5">
                            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#00f0ff]/20 blur-[40px]" />
                            <h4 className="mb-6 font-['Space_Grotesk'] text-[24px] leading-[1.2] font-medium tracking-[0.05em] lg:mb-4">Network Health</h4>
                            <div className="space-y-6 lg:space-y-4">
                                <div>
                                    <div className="mb-2 flex justify-between font-['Space_Grotesk'] text-[12px] leading-none font-semibold tracking-[0.1em] text-[#849495]">
                                        <span>Analysis Engine</span>
                                        <span className="text-[#00f0ff]">100% Online</span>
                                    </div>
                                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#111225]">
                                        <div className="h-full w-full bg-[#00f0ff] shadow-[0_0_10px_rgba(0,240,255,0.5)]" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4">
                                    <div>
                                        <p className="font-['Space_Grotesk'] text-[12px] leading-none font-semibold uppercase tracking-[0.1em] text-[#849495]">Scans (24h)</p>
                                        <p className="mt-1 font-['Space_Grotesk'] text-[32px] leading-[1.2] font-bold text-[#dbfcff]">14.2k</p>
                                    </div>
                                    <div>
                                        <p className="font-['Space_Grotesk'] text-[12px] leading-none font-semibold uppercase tracking-[0.1em] text-[#849495]">Threats Blocked</p>
                                        <p className="mt-1 font-['Space_Grotesk'] text-[32px] leading-[1.2] font-bold text-[#ffb4ab] drop-shadow-[0_0_8px_rgba(255,180,171,0.3)]">892</p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="flex flex-1 flex-col overflow-hidden rounded-xl border border-white/5 bg-[#323348]/40 backdrop-blur-[20px]">
                            <div className="flex items-center justify-between border-b border-white/5 bg-[#323348]/60 p-6 lg:p-5">
                                <h4 className="font-['Space_Grotesk'] text-[24px] leading-[1.2] font-medium tracking-[0.05em]">My History</h4>
                                <button aria-label="History options" className="text-[#849495] transition-colors hover:text-[#dbfcff]"><Icon className="!text-[20px]">more_horiz</Icon></button>
                            </div>
                            <div className="space-y-3 p-4 lg:space-y-2 lg:p-3">
                                {history.map((item) => (
                                    <div key={item.target} className="flex items-center justify-between rounded-lg border border-transparent p-3 transition-colors hover:border-white/5 hover:bg-white/5 lg:p-2">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111225]">
                                                <Icon className="text-[#849495]">{item.icon}</Icon>
                                            </div>
                                            <div>
                                                <p className="w-32 truncate font-mono font-['Space_Grotesk'] text-[12px] leading-none font-semibold tracking-[0.1em]">{item.target}</p>
                                                <p className="font-['Space_Grotesk'] text-[10px] font-semibold text-[#849495]">{item.date}</p>
                                            </div>
                                        </div>
                                        <span className={`rounded border px-2 py-0.5 font-['Space_Grotesk'] text-[10px] font-semibold ${item.safe
                                            ? 'border-[#00f0ff]/30 bg-[#00f0ff]/10 text-[#00f0ff]'
                                            : 'border-[#ffb4ab]/30 bg-[#ffb4ab]/10 text-[#ffb4ab]'
                                            }`}>
                                            {item.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </aside>
                </div>
            </main>
        </div>
    );
}
