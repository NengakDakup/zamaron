import { useState } from 'react';
import { Link } from 'react-router-dom';

const navigation = [
    { label: 'Dashboard', icon: 'dashboard', to: '/dashboard' },
    { label: 'Scam Detector', icon: 'security', to: '/scan' },
    { label: 'Course Library', icon: 'school', to: '/courses' },
    { label: 'Risk Reports', icon: 'analytics', active: true, to: '/risk-report' },
    { label: 'Settings', icon: 'settings', to: '/profile' }
];

const metrics = [
    {
        title: 'Liquidity Status',
        icon: 'water_drop',
        statusIcon: 'lock_open',
        value: 'Unlocked',
        detail: '100% of pool is movable'
    },
    {
        title: 'Contract Audit',
        icon: 'code',
        statusIcon: 'gpp_bad',
        value: 'Failed',
        detail: 'Honeypot characteristics found'
    },
    {
        title: 'Ownership',
        icon: 'pie_chart',
        statusIcon: 'group',
        value: '85.4%',
        detail: 'Held by top 5 wallets'
    }
];

const initialMessages = [
    {
        author: 'Zamaron AI',
        body: <>I've analyzed the $OMI contract. The <strong>Hidden Mint Function</strong> is a severe red flag. The deployer can print infinite tokens and dump them on the liquidity pool.</>
    },
    {
        author: 'You',
        body: 'What about the liquidity? It says unlocked.',
        user: true
    },
    {
        author: 'Zamaron AI',
        body: <>Exactly. Since it's unlocked, the creator can withdraw all paired ETH at any moment. Combined with the 85% ownership concentration, this setup is highly indicative of an imminent "Rug Pull".<br /><br />My recommendation: <strong>Do not engage.</strong></>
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

function MetricCard({ title, icon, statusIcon, value, detail }) {
    return (
        <section className="flex min-h-41 flex-col justify-between rounded-xl border border-[#3b494b]/50 bg-[#1d1e32]/40 p-6 backdrop-blur-[20px]">
            <div className="mb-6 flex items-start justify-between">
                <h3 className="font-['Space_Grotesk'] text-[12px] leading-none font-semibold uppercase tracking-widest text-[#849495]">{title}</h3>
                <Icon className="text-[#3b494b]">{icon}</Icon>
            </div>
            <div className="mt-auto flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#ffb4ab]/50 bg-[#93000a]/30 shadow-[0_0_20px_rgba(255,180,171,0.2)]">
                    <Icon className="text-[#ffb4ab]">{statusIcon}</Icon>
                </div>
                <div>
                    <div className="font-['Space_Grotesk'] text-[24px] leading-[1.2] font-medium tracking-[0.05em] text-[#ffb4ab]">{value}</div>
                    <div className="text-[14px] leading-[1.6] text-[#849495]">{detail}</div>
                </div>
            </div>
        </section>
    );
}

export default function RiskAnalyser({ embedded = false }) {
    const [question, setQuestion] = useState('');
    const [messages, setMessages] = useState(initialMessages);

    function sendQuestion(event) {
        event.preventDefault();
        const value = question.trim();
        if (!value) return;
        setMessages((current) => [...current, { author: 'You', body: value, user: true }]);
        setQuestion('');
    }

    return (
        <div className="relative h-screen w-full overflow-hidden bg-[#111225] font-['Manrope'] text-[#e1e0fb] selection:bg-[#00f0ff] selection:text-[#006970]">
            <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,rgba(39,40,61,0.4),#111225_55%,#111225)]" />
            <div className="pointer-events-none fixed inset-0 z-0 opacity-50 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[40px_40px]" />

            {!embedded && <nav className="fixed left-0 top-0 z-40 hidden h-full w-64 flex-col overflow-x-hidden border-r border-white/10 bg-slate-950/60 shadow-2xl backdrop-blur-2xl md:flex">
                <div className="flex flex-col gap-4 border-b border-white/5 p-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-[#3b494b] bg-gradient-to-tr from-cyan-900 to-[#00f0ff]/40">
                            <Icon filled className="text-[20px]! text-[#00f0ff]">person</Icon>
                        </div>
                        <div>
                            <h2 className="font-['Space_Grotesk'] text-xl leading-tight font-black text-cyan-400">Zamaron Terminal</h2>
                            <p className="mt-1 font-['Space_Grotesk'] text-[12px] leading-none font-semibold uppercase tracking-widest text-[#849495]">Elite Access</p>
                        </div>
                    </div>
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-2 overflow-x-hidden overflow-y-auto py-6">
                    {navigation.map((item) => (
                        <Link
                            key={item.label}
                            to={item.to}
                            className={`flex min-w-0 items-center gap-3 px-6 py-4 font-['Space_Grotesk'] text-[16px] font-medium transition-all ${item.active
                                ? 'border-r-4 border-cyan-400 bg-cyan-500/10 text-cyan-400 shadow-[inset_20px_0_40px_-20px_rgba(0,240,255,0.1)]'
                                : 'text-slate-500 hover:bg-white/5 hover:text-cyan-200'
                                }`}
                        >
                            <Icon filled={item.active}>{item.icon}</Icon>
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </div>
            </nav>}

            <main className={`relative z-10 overflow-x-hidden overflow-y-auto ${embedded ? 'min-h-[calc(100vh-4rem)]' : 'h-screen md:ml-64'}`}>
                <div className="mx-auto flex min-h-full max-w-7xl flex-col gap-16 p-6 sm:p-8">
                    <header id="overview" className="mt-4 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-3">
                                <span className="font-['Space_Grotesk'] text-[12px] leading-none font-semibold uppercase tracking-[0.2em] text-[#849495]">Target Entity</span>
                                <div className="h-px w-12 bg-[#3b494b]" />
                                <span className="font-mono text-[12px] leading-none font-semibold tracking-[0.1em] text-[#3b494b]">0x7F4...A92B</span>
                            </div>
                            <h1 className="font-['Space_Grotesk'] text-[40px] leading-[1.1] font-bold tracking-[-0.02em] text-[#e1e0fb] sm:text-[48px]">
                                Omicron Protocol <span className="text-[#3b494b]">($OMI)</span>
                            </h1>
                        </div>
                        <div className="group relative flex cursor-pointer items-center gap-3 overflow-hidden rounded-sm border border-[#ffb4ab]/50 bg-[#93000a]/20 px-8 py-3 shadow-[0_0_20px_rgba(255,180,171,0.2)] backdrop-blur-md">
                            <div className="absolute inset-0 h-[200%] w-full -translate-y-full bg-linear-to-b from-transparent via-[#ffb4ab]/10 to-transparent transition-transform duration-1000 group-hover:translate-y-0" />
                            <Icon className="text-[#ffb4ab] [text-shadow:0_0_10px_rgba(255,180,171,0.7)]">warning</Icon>
                            <span className="font-['Space_Grotesk'] text-[32px] leading-[1.2] font-semibold uppercase tracking-widest text-[#ffb4ab] [text-shadow:0_0_10px_rgba(255,180,171,0.7)]">High Risk</span>
                        </div>
                    </header>

                    <div className="grid flex-1 grid-cols-1 gap-6 lg:grid-cols-12">
                        <div className="flex flex-col gap-6 lg:col-span-8">
                            <div id="contract" className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <section className="relative flex min-h-[214px] flex-col justify-between overflow-hidden rounded-xl border border-[#ffb4ab]/30 bg-[#1d1e32]/40 p-6 backdrop-blur-[20px]">
                                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#ffb4ab]/10 blur-[40px]" />
                                    <div className="mb-6 flex items-start justify-between">
                                        <h3 className="font-['Space_Grotesk'] text-[12px] leading-none font-semibold uppercase tracking-widest text-[#849495]">Neural Risk Score</h3>
                                        <Icon className="text-[#3b494b]">memory</Icon>
                                    </div>
                                    <div className="mt-auto flex items-end gap-4">
                                        <div className="font-['Space_Grotesk'] text-[48px] leading-none font-bold tracking-[-0.02em] text-[#ffb4ab] [text-shadow:0_0_10px_rgba(255,180,171,0.7)]">94</div>
                                        <div className="mb-1 font-['Space_Grotesk'] text-[24px] leading-none font-medium tracking-[0.05em] text-[#3b494b]">/ 100</div>
                                    </div>
                                    <div className="mt-6 flex h-2 w-full overflow-hidden rounded-full bg-[#323348]">
                                        <div className="relative h-full w-[94%] bg-[#ffb4ab] shadow-[0_0_10px_rgba(255,180,171,0.8)]">
                                            <div className="absolute inset-y-0 right-0 w-4 bg-white/50 blur-[2px]" />
                                        </div>
                                    </div>
                                    <p className="mt-3 text-[14px] leading-[1.6] text-[#ffb4ab]/80">Critical vulnerabilities detected in contract execution path.</p>
                                </section>
                                {metrics.slice(0, 1).map((metric) => <MetricCard key={metric.title} {...metric} />)}
                                {metrics.slice(1).map((metric) => <MetricCard key={metric.title} {...metric} />)}
                            </div>

                            <section id="threat-vectors" className="flex flex-1 flex-col overflow-hidden rounded-xl border border-[#3b494b]/40 bg-[#1d1e32]/30 backdrop-blur-[30px]">
                                <div className="flex flex-col items-start justify-between gap-4 border-b border-[#3b494b]/30 bg-[#27283d]/60 p-6 sm:flex-row sm:items-center">
                                    <h2 className="font-['Space_Grotesk'] text-xl font-semibold text-[#e1e0fb]">Threat Vector Analysis</h2>
                                    <div className="flex gap-2">
                                        <span className="rounded-full border border-[#ffb4ab]/50 bg-[#93000a]/10 px-3 py-1 font-['Space_Grotesk'] text-[12px] leading-none font-semibold text-[#ffb4ab] shadow-[0_0_20px_rgba(255,180,171,0.2)]">Critical: 3</span>
                                        <span className="rounded-full border border-[#ffb1c3]/50 bg-[#ffccd6]/10 px-3 py-1 font-['Space_Grotesk'] text-[12px] leading-none font-semibold text-[#ffb1c3]">Warn: 2</span>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-6 overflow-y-auto p-6">
                                    <div className="relative border-l-2 border-[#ffb4ab] pl-6">
                                        <span className="absolute -left-[5px] top-1 h-2 w-2 rounded-full bg-[#ffb4ab] shadow-[0_0_8px_#ffb4ab]" />
                                        <h4 className="mb-2 font-['Space_Grotesk'] text-lg font-medium tracking-[0.05em] text-[#e1e0fb]">Hidden Mint Function</h4>
                                        <p className="mb-4 text-[16px] leading-[1.6] text-[#849495]">The contract contains an obfuscated `_internalMint` function callable exclusively by the deployer address, bypassing the standard hard cap.</p>
                                        <pre className="overflow-x-auto rounded border border-[#3b494b]/30 bg-[#111225]/80 p-4 font-mono text-sm text-[#ffb4ab]/80"><code>{`function 0x8a2b(address target, uint256 amt) internal {
  require(msg.sender == _owner);
  _balances[target] += amt;
}`}</code></pre>
                                    </div>
                                    <div className="relative border-l-2 border-[#ffb4ab] pl-6">
                                        <span className="absolute -left-[5px] top-1 h-2 w-2 rounded-full bg-[#ffb4ab] shadow-[0_0_8px_#ffb4ab]" />
                                        <h4 className="mb-2 font-['Space_Grotesk'] text-lg font-medium tracking-[0.05em] text-[#e1e0fb]">Trading Pause Capability</h4>
                                        <p className="text-[16px] leading-[1.6] text-[#849495]">A modifier exists that allows the owner to suspend transfer functions indefinitely, effectively trapping buyer liquidity (Honeypot signature).</p>
                                    </div>
                                    <div className="relative border-l-2 border-[#ffb1c3] pl-6">
                                        <span className="absolute -left-[5px] top-1 h-2 w-2 rounded-full bg-[#ffb1c3] shadow-[0_0_8px_#ffb1c3]" />
                                        <h4 className="mb-2 font-['Space_Grotesk'] text-lg font-medium tracking-[0.05em] text-[#e1e0fb]">Tax Modification</h4>
                                        <p className="text-[16px] leading-[1.6] text-[#849495]">Buy/Sell taxes are currently set to 5%, but the contract allows the owner to set them up to 99% without a timelock.</p>
                                    </div>
                                </div>
                            </section>
                        </div>

                        <aside id="ai-mentor" className="h-[800px] lg:col-span-4 lg:h-auto">
                            <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-[#3b494b]/30 bg-[#1d1e32]/20 shadow-[0_0_40px_rgba(0,0,0,0.5)] backdrop-blur-[40px]">
                                <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-[#00f0ff]/5 blur-[60px]" />
                                <div className="z-10 flex items-center gap-4 border-b border-[#3b494b]/30 bg-[#27283d]/40 p-6">
                                    <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-2 border-[#dbfcff]/50 bg-gradient-to-br from-[#00f0ff]/20 to-[#cf5cff]/40 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                                        <Icon className="text-[#dbfcff]">smart_toy</Icon>
                                    </div>
                                    <div>
                                        <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-[#e1e0fb]">Zamaron Neural AI</h3>
                                        <p className="flex items-center gap-2 font-['Space_Grotesk'] text-[12px] leading-none font-semibold tracking-widest text-[#dbfcff]">
                                            <span className="h-2 w-2 animate-pulse rounded-full bg-[#dbfcff] shadow-[0_0_8px_#00f0ff]" />
                                            ONLINE MENTOR
                                        </p>
                                    </div>
                                </div>
                                <div className="z-10 flex flex-1 flex-col gap-6 overflow-y-auto p-6">
                                    {messages.map((message, index) => (
                                        <div key={`${message.author}-${index}`} className={`flex max-w-[90%] flex-col gap-2 ${message.user ? 'self-end items-end' : ''}`}>
                                            <span className={`font-['Space_Grotesk'] text-[12px] leading-none font-semibold text-[#849495] ${message.user ? 'mr-4' : 'ml-4'}`}>{message.author}</span>
                                            <div className={`rounded-2xl border p-4 text-[16px] leading-[1.6] ${message.user
                                                ? 'rounded-tr-sm border-[#dbfcff]/30 bg-[#dbfcff]/10 text-[#dbfcff] shadow-[0_0_15px_rgba(0,240,255,0.05)]'
                                                : 'rounded-tl-sm border-[#3b494b]/50 bg-[#27283d]/80 text-[#e1e0fb]'
                                                }`}>
                                                {message.body}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <form className="z-10 border-t border-[#3b494b]/30 bg-[#1d1e32]/50 p-4" onSubmit={sendQuestion}>
                                    <div className="relative flex items-center">
                                        <input
                                            className="w-full rounded-full border border-[#3b494b]/50 bg-[#111225] py-3 pl-6 pr-12 text-[16px] leading-[1.6] text-[#e1e0fb] outline-none placeholder:text-[#849495] focus:border-[#dbfcff] focus:ring-1 focus:ring-[#dbfcff] focus:shadow-[0_0_15px_rgba(0,240,255,0.2)]"
                                            onChange={(event) => setQuestion(event.target.value)}
                                            placeholder="Ask the Neural Mentor about $OMI..."
                                            value={question}
                                        />
                                        <button aria-label="Send question" className="absolute right-2 flex h-10 w-10 items-center justify-center rounded-full text-[#dbfcff] transition-colors hover:bg-[#dbfcff]/10" type="submit">
                                            <Icon>send</Icon>
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </aside>
                    </div>

                    <footer className="mt-8 flex w-full flex-col items-center gap-6 border-t border-white/5 py-12">
                        <div className="flex flex-wrap justify-center gap-8 font-['Space_Grotesk'] text-xs uppercase tracking-widest text-slate-600">
                            {['Security Audit', 'Privacy Matrix', 'Terms of Intel', 'Neural API'].map((link) => (
                                <a key={link} className="transition-colors hover:text-cyan-400 hover:opacity-80" href="#">{link}</a>
                            ))}
                        </div>
                        <p className="text-center font-['Space_Grotesk'] text-xs uppercase tracking-widest text-slate-600">© 2024 ZAMARON PROTOCOL. SECURE THE FRONTIER.</p>
                    </footer>
                </div>
            </main>
        </div>
    );
}
