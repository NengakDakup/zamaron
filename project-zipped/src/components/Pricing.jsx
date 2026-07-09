import { Link } from 'react-router-dom';

const plans = [
    {
        name: 'Basic',
        price: '$0',
        suffix: '/ month',
        description: 'Essential security tools for individual explorers.',
        features: [
            { label: 'Standard scans', available: true },
            { label: 'Public advisories', available: true },
            { label: 'AI Mentor access', available: false }
        ],
        action: 'Choose Plan'
    },
    {
        name: 'Guardian',
        price: '$49',
        suffix: '/ month',
        description: 'Advanced protection for active traders and analysts.',
        features: [
            { label: 'Deep audits', available: true },
            { label: 'AI Mentor access', available: true },
            { label: 'Custom alerts', available: true }
        ],
        action: 'Choose Plan',
        popular: true
    },
    {
        name: 'Citadel',
        price: 'Custom',
        description: 'Enterprise-grade infrastructure for institutions.',
        features: [
            { label: 'Institutional nodes', available: true },
            { label: 'Priority API', available: true },
            { label: 'White-glove support', available: true }
        ],
        action: 'Contact Sales'
    }
];

const comparison = [
    ['Smart Contract Scans', 'Standard', 'Deep', 'Unlimited Deep'],
    ['Real-time Alerts', 'Public Only', 'Custom', 'Dedicated Node'],
    ['AI Mentor', 'remove', 'check', 'check'],
    ['API Access', 'remove', 'Standard Rate', 'Priority Rate']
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
    return (
        <div className={`relative overflow-hidden border border-white/10 bg-white/[0.05] backdrop-blur-[20px] ${className}`}>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
            {children}
        </div>
    );
}

function ComparisonValue({ value, emphasized = false }) {
    if (value === 'remove') return <Icon className="text-[#849495]">remove</Icon>;
    if (value === 'check') return <Icon filled className="text-[#00f0ff]">check</Icon>;
    return <span className={emphasized ? 'text-[#e1e2eb]' : ''}>{value}</span>;
}

export default function Pricing() {
    return (
        <div className="h-screen w-full overflow-x-hidden overflow-y-auto bg-[#10131a] bg-[radial-gradient(circle_at_50%_50%,rgba(0,240,255,0.05)_0%,transparent_50%),radial-gradient(circle_at_80%_20%,rgba(116,0,159,0.05)_0%,transparent_40%)] bg-fixed font-['Geist'] text-[#e1e2eb] selection:bg-[#00f0ff] selection:text-[#006970]">

            <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-xl">
                <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-4 md:px-12">
                    <Link to="/" className="font-['Sora'] text-[24px] leading-8 font-bold text-[#00f0ff]">Zamaron</Link>
                    <div className="hidden items-center gap-8 text-[16px] leading-6 md:flex">
                        <Link className="text-[#b9cacb] transition-all duration-300 hover:text-[#dbfcff] hover:brightness-125" to="/courses">Academy</Link>
                        <Link className="text-[#b9cacb] transition-all duration-300 hover:text-[#dbfcff] hover:brightness-125" to="/scan">Scanner</Link>
                        <Link className="text-[#b9cacb] transition-all duration-300 hover:text-[#dbfcff] hover:brightness-125" to="/risk-analyser">Audit</Link>
                        <Link className="text-[#b9cacb] transition-all duration-300 hover:text-[#dbfcff] hover:brightness-125" to="/trading">Ecosystem</Link>
                    </div>
                    <button className="rounded-lg border border-[#00f0ff]/50 bg-[#00f0ff]/20 px-6 py-2 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] text-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all duration-300 hover:bg-[#00f0ff]/30 active:scale-95" type="button">
                        Connect Wallet
                    </button>
                </div>
            </nav>

            <main className="relative z-10 mx-auto w-full max-w-[1280px] flex-grow px-4 pt-32 pb-24 md:px-12">
                <header className="mb-16 text-center md:mb-24">
                    <h1 className="mb-4 font-['Sora'] text-[32px] leading-10 font-bold tracking-[-0.01em] text-[#00f0ff] md:text-[48px] md:leading-[56px] md:tracking-[-0.02em]">Secure Your Infrastructure</h1>
                    <p className="mx-auto max-w-2xl text-[18px] leading-7 text-[#b9cacb]">Choose the tier that fits your operational scale. From standard audits to institutional-grade node security.</p>
                </header>

                <div className="mb-24 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
                    {plans.map((plan) => (
                        <GlassPanel
                            className={`flex flex-col rounded-xl p-8 transition-all duration-300 hover:brightness-120 ${plan.popular
                                ? 'border-[#00f0ff]/30 shadow-[inset_0_0_20px_rgba(0,240,255,0.1),0_20px_40px_rgba(0,0,0,0.5),0_0_30px_rgba(0,240,255,0.05)] md:-translate-y-4 hover:border-[#00f0ff]/60 hover:shadow-[inset_0_0_25px_rgba(0,240,255,0.2),0_0_40px_rgba(0,240,255,0.1)]'
                                : 'hover:border-white/20'
                                }`}
                            key={plan.name}
                        >
                            {plan.popular && (
                                <div className="absolute right-0 top-0 z-10 rounded-bl-lg bg-[#00f0ff] px-3 py-1 font-['JetBrains_Mono'] text-xs font-bold text-[#006970] shadow-[0_0_10px_rgba(0,240,255,0.5)]">
                                    MOST POPULAR
                                </div>
                            )}
                            <div className="relative z-10 mb-8">
                                <h3 className={`mb-2 font-['Sora'] text-[32px] leading-10 font-semibold ${plan.popular ? 'text-[#00f0ff]' : 'text-[#e1e2eb]'}`}>{plan.name}</h3>
                                <div className="flex items-baseline gap-2">
                                    <span className="font-['Sora'] text-[48px] leading-[56px] font-bold tracking-[-0.02em] text-[#00f0ff]">{plan.price}</span>
                                    {plan.suffix && <span className="text-[16px] leading-6 text-[#b9cacb]">{plan.suffix}</span>}
                                </div>
                                <p className="mt-4 text-[16px] leading-6 text-[#b9cacb]">{plan.description}</p>
                            </div>

                            <ul className="relative z-10 mb-8 flex-grow space-y-4">
                                {plan.features.map((feature) => (
                                    <li className={`flex items-center gap-3 ${feature.available ? '' : 'opacity-50'}`} key={feature.label}>
                                        <Icon filled={feature.available} className={`!text-xl ${feature.available ? 'text-[#00f0ff]' : 'text-[#849495]'}`}>{feature.available ? 'check_circle' : 'cancel'}</Icon>
                                        <span className="text-[16px] leading-6">{feature.label}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                className={`relative z-10 w-full rounded-lg py-3 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] transition-all duration-300 ${plan.popular
                                    ? 'bg-[#00f0ff]/80 font-bold text-[#006970] shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:bg-[#00f0ff]'
                                    : 'border border-white/20 text-[#e1e2eb] hover:bg-white/5'
                                    }`}
                                type="button"
                            >
                                {plan.action}
                            </button>
                        </GlassPanel>
                    ))}
                </div>

                <section className="mt-24">
                    <h2 className="mb-12 text-center font-['Sora'] text-[24px] leading-8 font-semibold">Detailed Feature Comparison</h2>
                    <GlassPanel className="overflow-x-auto rounded-xl">
                        <table className="w-full min-w-[720px] border-collapse text-left">
                            <thead>
                                <tr className="border-b border-white/10 bg-white/5">
                                    {['Features', 'Basic', 'Guardian', 'Citadel'].map((heading) => (
                                        <th className={`p-6 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] ${heading === 'Features' ? 'text-[#b9cacb] uppercase tracking-wider' : `text-center ${heading === 'Guardian' ? 'text-[#00f0ff]' : 'text-[#e1e2eb]'}`}`} key={heading}>{heading}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5 text-[16px] leading-6 text-[#b9cacb]">
                                {comparison.map((row) => (
                                    <tr className="transition-colors hover:bg-white/5" key={row[0]}>
                                        <td className="p-6">{row[0]}</td>
                                        {row.slice(1).map((value, index) => (
                                            <td className="p-6 text-center" key={`${row[0]}-${index}`}>
                                                <ComparisonValue emphasized={index > 0 && value !== 'Standard Rate'} value={value} />
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </GlassPanel>
                </section>
            </main>

            <footer className="w-full bg-[#0b0e14] py-12 text-[#7df4ff]">
                <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-4 md:grid-cols-4 md:px-12">
                    <div className="col-span-1 mb-8 md:mb-0">
                        <div className="mb-4 font-['Sora'] text-[32px] leading-10 font-semibold text-[#00f0ff]">Zamaron</div>
                        <p className="text-[16px] leading-6 text-[#b9cacb] opacity-80">© 2024 Zamaron Protocol. Securing the Decentralized Web.</p>
                    </div>
                    <div className="col-span-1 flex flex-wrap items-start gap-x-12 gap-y-4 text-[16px] leading-6 md:col-span-3 md:justify-end">
                        {['Security Manifesto', 'API Docs', 'Bug Bounty', 'Privacy Policy', 'Terms of Service'].map((link) => (
                            <a key={link} className="text-[#b9cacb] opacity-80 transition-opacity hover:text-[#00dbe9] hover:opacity-100" href="#">{link}</a>
                        ))}
                    </div>
                </div>
            </footer>
        </div>
    );
}
