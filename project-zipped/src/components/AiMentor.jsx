import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const navItems = [
    { label: 'Dashboard', icon: 'dashboard', to: '/dashboard' },
    { label: 'Learning', icon: 'school', active: true, to: '/courses' },
    { label: 'Scanners', icon: 'biotech', to: '/scan' },
    { label: 'Settings', icon: 'settings', to: '/profile' }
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

function AiAvatar({ large = false }) {
    return (
        <div className={`${large ? 'h-12 w-12' : 'h-8 w-8 mt-1'} relative flex shrink-0 items-center justify-center rounded-full border border-[#00f0ff]/30 bg-white/[0.03] backdrop-blur-[20px]`}>
            <Icon filled={large} className={`${large ? '' : '!text-sm'} text-[#00f0ff] [text-shadow:0_0_10px_rgba(0,240,255,0.5)]`}>psychology</Icon>
            {large && <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#10131a] bg-green-500" />}
        </div>
    );
}

export default function AiMentor({ embedded = false }) {
    const [message, setMessage] = useState('');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const textareaRef = useRef(null);
    const glassPanel = 'relative border border-white/10 bg-white/[0.03] backdrop-blur-[20px]';

    const handleMessageChange = (event) => {
        setMessage(event.target.value);
        const textarea = textareaRef.current;
        if (!textarea) return;
        textarea.style.height = 'auto';
        textarea.style.height = `${Math.min(textarea.scrollHeight, 128)}px`;
    };

    return (
        <div className={`w-full overflow-hidden bg-[#10131a] font-['Geist'] text-[#e1e2eb] ${embedded ? 'h-full flex-1 flex flex-col' : 'h-screen'}`}>
            {!embedded && isMobileMenuOpen && (
                <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden" onClick={() => setIsMobileMenuOpen(false)} />
            )}

            {!embedded && <nav className="fixed right-0 top-0 z-50 flex h-16 w-full md:w-[calc(100%-16rem)] items-center justify-between border-b border-white/10 bg-[#10131a]/80 md:bg-[#10131a]/5 px-6 backdrop-blur-[20px]">
                <div className="flex items-center gap-4">
                    <button className="md:hidden text-[#00dbe9]" onClick={() => setIsMobileMenuOpen(true)}>
                        <Icon>menu</Icon>
                    </button>
                    <span className="hidden font-['Sora'] text-[24px] leading-8 font-bold text-[#00dbe9] md:block">Zamaron</span>
                    <div className="hidden mx-2 h-4 w-px bg-white/20 md:block" />
                    <span className="font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] text-[#00f0ff]">AI MENTOR</span>
                </div>

                <div className="flex items-center gap-6">
                    <div className="relative hidden md:block">
                        <Icon className="absolute left-3 top-1/2 !text-sm -translate-y-1/2 text-[#b9cacb]">search</Icon>
                        <input
                            className="w-64 rounded-full border border-white/10 bg-[#272a31]/50 py-1.5 pl-9 pr-4 font-['JetBrains_Mono'] text-sm outline-none transition-colors placeholder:text-[#b9cacb]/50 focus:border-[#00f0ff] focus:bg-[#272a31]"
                            placeholder="Search insights..."
                            type="text"
                        />
                    </div>
                    <div className="flex items-center gap-4">
                        <button aria-label="Notifications" className="text-[#b9cacb] transition-colors hover:text-[#dbfcff]"><Icon>notifications</Icon></button>
                        <button aria-label="Wallet" className="text-[#b9cacb] transition-colors hover:text-[#dbfcff]"><Icon>account_balance_wallet</Icon></button>
                        <button className="hidden ml-2 rounded-full border border-[#00f0ff]/30 px-4 py-1.5 font-['JetBrains_Mono'] text-[14px] text-[#00f0ff] transition-colors hover:bg-[#00f0ff]/10 md:block">
                            Connect Wallet
                        </button>
                    </div>
                </div>
            </nav>}

            {!embedded && <aside className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-white/10 bg-[#10131a]/95 py-12 shadow-xl backdrop-blur-[20px] transition-transform duration-300 md:translate-x-0 md:bg-[#10131a]/5 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="mb-12 px-6">
                    <h1 className="font-['Sora'] text-[24px] leading-8 font-bold tracking-tight text-[#00dbe9]">Zamaron</h1>
                    <p className="mt-1 font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest text-[#b9cacb]">Elite Protocol</p>
                </div>
                <nav className="flex flex-1 flex-col gap-2 px-4">
                    {navItems.map((item) => (
                        <Link
                            key={item.label}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`flex items-center gap-3 rounded-lg px-4 py-3 text-[16px] leading-6 transition-colors ${item.active
                                ? 'border-l-2 border-[#00f0ff] bg-white/10 text-[#00dbe9]'
                                : 'text-[#b9cacb] hover:bg-white/10 hover:text-white'
                                }`}
                            to={item.to}
                        >
                            <Icon className={item.active ? 'scale-105' : ''}>{item.icon}</Icon>
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </nav>
                <div className="mt-auto px-4">
                    <div className={`${glassPanel} mb-4 flex items-center gap-3 rounded-xl p-4`}>
                        <img
                            alt="User profile avatar"
                            className="h-10 w-10 rounded-full border border-white/20 object-cover"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBA0NGBMl3jObZ0StdWYHYjGPw5dIWuZrFoK62sUbOuN9i-1vdvhaPrxBGvbi5BdMf9ZM04eJUFWlqWgfLE-BpTZxA7zNhA7e3IFVw7yOG_BuGFzGZdEDGv0r0cO0WkDOc3azBifObYccrnWR6b3YRRZwXSpUcQGL93N2eAAtgn4ucgQ0aO7U4nGdbNMmJUMEVo1UvFMTfUiUDXYylkqmxaODUe2-O2bvv626M_vF3cnyCUNo36l6GTTKFiqBIfwPWGJff2M9m4pRsz"
                        />
                        <div className="flex flex-col">
                            <span className="font-['JetBrains_Mono'] text-sm">0x7F...3A91</span>
                            <span className="text-xs text-[#00dbe9]">Premium Tier</span>
                        </div>
                    </div>
                </div>
            </aside>}

            <main className={`relative flex w-full flex-col overflow-hidden bg-[#10131a] [background-image:url('data:image/svg+xml,%3Csvg_width=%2760%27_height=%2760%27_viewBox=%270_0_60_60%27_xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cg_fill=%27%2300f0ff%27_fill-opacity=%270.05%27%3E%3Cpath_d=%27M36_34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6_34v-4H4v4H0v2h4v4h2V6h4V4H6z%27/%3E%3C/g%3E%3C/svg%3E')] ${embedded ? 'h-full flex-1' : 'h-screen pt-16 md:ml-64 md:w-[calc(100%-16rem)]'}`}>
                <div className="pointer-events-none absolute left-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-[#00f0ff]/5 blur-[120px]" />
                <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full bg-[#b600f8]/5 blur-[100px]" />

                <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 gap-6 overflow-hidden p-12">
                    <section className={`${glassPanel} flex min-w-0 flex-1 flex-col overflow-hidden rounded-2xl`}>
                        <header className="z-20 flex items-center justify-between border-b border-white/10 bg-[#10131a]/40 p-6 backdrop-blur-md">
                            <div className="flex items-center gap-4">
                                <AiAvatar large />
                                <div>
                                    <h2 className="m-0 font-['Sora'] text-[24px] leading-8 font-semibold">Zamaron Sentinel</h2>
                                    <p className="mt-1 font-['JetBrains_Mono'] text-[12px] uppercase tracking-wider text-[#00dbe9]">Security Analysis Core</p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button aria-label="History" className="rounded-lg p-2 text-[#b9cacb] transition-colors hover:bg-white/5 hover:text-[#dbfcff]"><Icon>history</Icon></button>
                                <button aria-label="More options" className="rounded-lg p-2 text-[#b9cacb] transition-colors hover:bg-white/5 hover:text-[#dbfcff]"><Icon>more_vert</Icon></button>
                            </div>
                        </header>

                        <div className="custom-feed-scroll z-10 flex flex-1 flex-col gap-6 overflow-y-auto p-6">
                            <div className="my-2 text-center font-['JetBrains_Mono'] text-xs text-[#b9cacb]/50">TODAY 14:22 UTC</div>

                            <div className="flex max-w-[85%] gap-4">
                                <AiAvatar />
                                <div className="rounded-[1rem_1rem_1rem_0] border border-[#00f0ff]/30 bg-white/[0.02] p-4 text-[16px] leading-6 shadow-[0_0_15px_rgba(0,240,255,0.05)]">
                                    <p className="mb-2">System initialized. I am your Zamaron Sentinel.</p>
                                    <p>I can analyze smart contracts, audit wallet behaviors, or explain complex DeFi security concepts. What threat vector would you like to investigate today?</p>
                                    <div className="mt-3 flex flex-wrap gap-2">
                                        {['Audit Contract', 'Explain Flash Loans'].map((label) => (
                                            <button key={label} className="rounded border border-[#00f0ff]/20 bg-[#00f0ff]/5 px-2 py-1 font-['JetBrains_Mono'] text-xs text-[#00f0ff] transition-colors hover:bg-[#00f0ff]/10">{label}</button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="flex max-w-[85%] flex-row-reverse gap-4 self-end">
                                <div className="mt-1 h-8 w-8 shrink-0 overflow-hidden rounded-full border border-white/20">
                                    <img
                                        alt="User avatar"
                                        className="h-full w-full object-cover"
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFikMHid4JxXU97jooPtURnzv_PUIj1fNQRuq_3P7H4uHQ_GckRLbcZjPNfiXzn6GTZCnVj-5x8_2gyUvpOVoypG2WvqLvPZr9BRSUxkoK6qOrpKdxkV_G-0diHrVBeQ_lwwjaoIGxTCZIxic8aBG4iVD5NpY3geOA6mjY6WiIdnD_NRIQJ7z4t2reM8yY-Bzg1ijPaUTDBt1ubusqXcf4SfQjavwiLJh2A6lnlOUFhwEDByTeZibl9CyHQ0vKW1jsHxK5qu0HA8R2"
                                    />
                                </div>
                                <div className="rounded-[1rem_1rem_0_1rem] border border-[#00f0ff]/10 bg-[#00f0ff]/5 p-4 text-[16px] leading-6">
                                    <p>Can you analyze this token contract for potential honeypot mechanisms? 0x8A7...F3B2</p>
                                </div>
                            </div>

                            <div className="flex max-w-[85%] gap-4">
                                <AiAvatar />
                                <div className="rounded-[1rem_1rem_1rem_0] border border-[#00f0ff]/30 bg-white/[0.02] p-4 text-[16px] leading-6 shadow-[0_0_15px_rgba(0,240,255,0.05)]">
                                    <p className="mb-4">
                                        Analyzing contract <span className="rounded bg-[#00f0ff]/10 px-1 font-['JetBrains_Mono'] text-[#00dbe9]">0x8A7...F3B2</span>...
                                    </p>
                                    <div className="mb-4 rounded-lg border border-white/10 border-l-2 border-l-[#ffb4ab]/50 bg-[#ffb4ab]/5 p-3">
                                        <div className="mb-1 flex items-center gap-2">
                                            <Icon className="!text-sm text-[#ffb4ab]">warning</Icon>
                                            <span className="font-['JetBrains_Mono'] text-sm font-bold text-[#ffb4ab]">CRITICAL RISK DETECTED</span>
                                        </div>
                                        <p className="text-sm text-[#b9cacb]">
                                            Modified <code className="rounded bg-[#272a31] px-1 font-['JetBrains_Mono'] text-xs">transferFrom()</code> logic restricts selling. 98% probability of Honeypot architecture.
                                        </p>
                                    </div>
                                    <p>The contract contains a hidden state variable that allows only the owner to whitelist addresses for selling. I recommend <strong>avoiding interaction</strong> with this entity.</p>
                                    <div className="mt-4 flex items-center gap-4 border-t border-white/10 pt-3">
                                        <span className="font-['JetBrains_Mono'] text-xs text-[#b9cacb]">Was this insight helpful?</span>
                                        <div className="flex gap-2">
                                            <button aria-label="Helpful" className="text-[#b9cacb] transition-colors hover:text-[#dbfcff]"><Icon className="!text-sm">thumb_up</Icon></button>
                                            <button aria-label="Not helpful" className="text-[#b9cacb] transition-colors hover:text-[#ffb4ab]"><Icon className="!text-sm">thumb_down</Icon></button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex max-w-[85%] gap-4">
                                <AiAvatar />
                                <div className="flex items-center rounded-[1rem_1rem_1rem_0] border border-[#00f0ff]/30 bg-white/[0.02] p-4 shadow-[0_0_15px_rgba(0,240,255,0.05)]">
                                    <div className="flex gap-1">
                                        {[0, 1, 2].map((dot) => (
                                            <span key={dot} className="h-1 w-1 animate-pulse rounded-full bg-[#00f0ff]" style={{ animationDelay: `${dot * 0.2}s` }} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="z-20 border-t border-white/10 bg-[#272a31]/80 p-4 backdrop-blur-xl">
                            <div className="relative flex items-end gap-2">
                                <button aria-label="Attach file" className="mb-1 shrink-0 p-3 text-[#b9cacb] transition-colors hover:text-[#00f0ff]"><Icon>attach_file</Icon></button>
                                <div className="relative flex-1">
                                    <textarea
                                        ref={textareaRef}
                                        value={message}
                                        onChange={handleMessageChange}
                                        className="custom-feed-scroll max-h-32 min-h-12 w-full resize-none overflow-y-auto rounded-xl border border-white/10 bg-[#10131a]/50 px-4 py-3 pr-40 outline-none transition-colors placeholder:text-[#b9cacb]/50 focus:border-[#00f0ff] focus:bg-[#10131a]/80"
                                        placeholder="Ask AI Mentor about contract security..."
                                        rows={1}
                                    />
                                    <span className="absolute bottom-3 right-3 rounded border border-white/10 bg-white/5 px-2 py-0.5 font-['JetBrains_Mono'] text-[10px] text-[#b9cacb]">CMD + ENTER to send</span>
                                </div>
                                <button aria-label="Send message" className="mb-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#00f0ff]/80 text-[#10131a] shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-colors hover:bg-[#00f0ff]"><Icon>send</Icon></button>
                            </div>
                        </div>
                    </section>

                    <aside className="hidden w-80 shrink-0 flex-col gap-4 lg:flex">
                        <section className={`${glassPanel} rounded-2xl border-t-2 border-t-[#00f0ff] p-5`}>
                            <h3 className="mb-4 flex items-center gap-2 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] text-[#00f0ff]">
                                <Icon className="!text-sm animate-pulse">radar</Icon>
                                ACTIVE ANALYSIS
                            </h3>
                            <div className="relative mb-4 flex h-32 w-full items-center justify-center overflow-hidden rounded-lg border border-white/5 bg-[#0b0e14]">
                                <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(#00f0ff_1px,transparent_1px)] [background-size:10px_10px]" />
                                <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full border border-[#00f0ff]/50 [animation-duration:3s]" />
                                <svg className="absolute inset-0 h-full w-full opacity-50" preserveAspectRatio="none" viewBox="0 0 100 100">
                                    <line stroke="#00f0ff" strokeDasharray="2,2" strokeWidth="0.5" x1="50" x2="20" y1="50" y2="20" />
                                    <line stroke="#00f0ff" strokeDasharray="2,2" strokeWidth="0.5" x1="50" x2="80" y1="50" y2="30" />
                                    <line stroke="#00f0ff" strokeDasharray="2,2" strokeWidth="0.5" x1="50" x2="30" y1="50" y2="80" />
                                </svg>
                                <div className="absolute left-1/2 top-1/2 z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#00f0ff] bg-[#00f0ff]/20">
                                    <Icon className="!text-xs text-[#00f0ff]">hub</Icon>
                                </div>
                            </div>
                            <div className="space-y-3 font-['JetBrains_Mono'] text-xs">
                                <div className="flex items-center justify-between border-b border-white/5 pb-2"><span className="text-[#b9cacb]">Target</span><span className="w-24 truncate text-right">0x8A7...F3B2</span></div>
                                <div className="flex items-center justify-between border-b border-white/5 pb-2"><span className="text-[#b9cacb]">Network</span><span>Ethereum</span></div>
                                <div className="flex items-center justify-between"><span className="text-[#b9cacb]">Risk Score</span><span className="font-bold text-[#ffb4ab] drop-shadow-[0_0_5px_rgba(255,180,171,0.5)]">98 / 100</span></div>
                            </div>
                        </section>

                        <section className={`${glassPanel} flex-1 rounded-2xl p-5`}>
                            <h3 className="mb-4 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] text-[#b9cacb]">SUGGESTED DEEP DIVES</h3>
                            <div className="flex flex-col gap-2">
                                {[
                                    { icon: 'school', color: 'text-[#00dbe9]', title: 'Anatomy of a Honeypot', text: 'Understand the code mechanisms used to trap liquidity.' },
                                    { icon: 'security', color: 'text-[#ebb2ff]', title: 'Audit Checklists', text: 'The 5 essential steps before interacting with a new protocol.' }
                                ].map((topic) => (
                                    <button key={topic.title} className="group flex items-start gap-3 rounded-lg border border-white/5 bg-white/5 p-3 text-left transition-colors hover:border-[#00f0ff]/30 hover:bg-white/10">
                                        <Icon className={`mt-0.5 !text-sm ${topic.color}`}>{topic.icon}</Icon>
                                        <div>
                                            <h4 className="mb-1 text-sm">{topic.title}</h4>
                                            <p className="line-clamp-2 text-xs text-[#b9cacb]">{topic.text}</p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </section>
                    </aside>
                </div>
            </main>
        </div>
    );
}
