const plans = [
    {
        name: 'Initiate',
        price: '$19',
        features: ['Basic token scanning', 'Community support'],
        action: 'Downgrade',
        titleClass: 'text-[#b9cacb]',
        iconClass: 'text-[#849495]',
        buttonClass: 'border-[#849495]/30 text-[#e1e2eb] hover:bg-white/5',
        opacity: 'opacity-80 hover:opacity-100'
    },
    {
        name: 'Guardian Elite',
        price: '$49',
        features: ['All Initiate features', 'Unlimited contract audits', 'Real-time alerts'],
        action: 'Current Plan',
        titleClass: 'text-[#00dbe9]',
        iconClass: 'text-[#00f0ff]',
        buttonClass: 'border-[#00f0ff]/50 bg-[#00f0ff]/20 text-[#00dbe9] cursor-default',
        cardClass: 'border-[#00f0ff]/30 md:-translate-y-4',
        verified: true,
        current: true
    },
    {
        name: 'Omniscient',
        price: '$199',
        features: ['Everything in Guardian', 'Dedicated security node', 'API Access'],
        action: 'Upgrade',
        titleClass: 'text-[#ebb2ff]',
        iconClass: 'text-[#ebb2ff]',
        buttonClass: 'border-[#b600f8]/50 bg-[#b600f8]/20 text-[#ebb2ff] hover:bg-[#b600f8]/30',
        cardClass: 'border-[#b600f8]/30 hover:border-[#b600f8]/60'
    }
];

const invoices = [
    { date: 'Sep 15, 2024', id: '#INV-98234', amount: '$49.00' },
    { date: 'Aug 15, 2024', id: '#INV-97112', amount: '$49.00' },
    { date: 'Jul 15, 2024', id: '#INV-96005', amount: '$49.00' }
];

function Icon({ children, className = '' }) {
    return <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>{children}</span>;
}

export default function Billing() {
    const glassPanel = 'relative overflow-hidden border border-white/10 bg-white/[0.05] backdrop-blur-[20px]';

    return (
        <div className="relative z-10 flex h-full w-full flex-1 flex-col">
            <div className="pointer-events-none absolute inset-0 z-0 opacity-30 [background-image:linear-gradient(to_bottom,rgba(0,240,255,0.05)_1px,transparent_1px),radial-gradient(circle_at_50%_50%,rgba(0,240,255,0.05)_0%,transparent_50%)] [background-size:100%_32px,100px_100px]" />

            <main className="mx-auto w-full max-w-[1280px] flex-1 p-4 md:p-12 md:pt-24">
                <div className="mb-12">
                    <h2 className="mb-2 font-['Sora'] text-[48px] leading-[56px] font-bold tracking-[-0.02em]">Billing &amp; Plans</h2>
                    <p className="text-[18px] leading-7 text-[#b9cacb]">Manage your elite protocol access and subscription status.</p>
                </div>

                <section className={`${glassPanel} mb-16 rounded-xl p-8 transition-colors duration-500 hover:border-white/20 hover:bg-white/[0.07]`}>
                    <div className="pointer-events-none absolute right-0 top-0 p-6 opacity-20">
                        <Icon className="!text-6xl text-[#00f0ff]">diamond</Icon>
                    </div>
                    <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                        <div>
                            <div className="mb-4 flex items-center gap-3">
                                <span className="rounded border border-[#00f0ff]/30 bg-[#00f0ff]/20 px-3 py-1 font-['JetBrains_Mono'] text-xs uppercase tracking-wider text-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.5)]">Active Plan</span>
                            </div>
                            <h3 className="mb-1 font-['Sora'] text-[32px] leading-10 font-semibold text-[#00dbe9]">Guardian Elite</h3>
                            <p className="text-3xl font-bold">$49<span className="text-lg font-normal text-[#b9cacb]">/mo</span></p>
                            <ul className="mt-6 space-y-3 text-[16px] leading-6 text-[#b9cacb]">
                                {['Unlimited smart contract audits', 'Real-time vulnerability scanning', 'Advanced neural network scam detection'].map((feature) => (
                                    <li key={feature} className="flex items-center gap-2"><Icon className="!text-sm text-[#00f0ff]">check_circle</Icon>{feature}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="flex w-full flex-col gap-4 lg:w-auto">
                            <div className={`${glassPanel} rounded-lg bg-[#272a31]/40 p-4 text-sm`}>
                                <p className="mb-1 text-[#b9cacb]">Next billing date:</p>
                                <p className="font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em]">Oct 15, 2024</p>
                            </div>
                            <button className="w-full rounded-lg border border-[#849495]/30 bg-[#1d2026]/50 px-6 py-3 transition-colors hover:bg-[#1d2026] lg:w-auto">Manage Payment Method</button>
                        </div>
                    </div>
                </section>

                <section className="mb-16">
                    <h3 className="mb-8 font-['Sora'] text-[24px] leading-8 font-semibold">Available Protocols</h3>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {plans.map((plan) => (
                            <article key={plan.name} className={`${glassPanel} ${plan.cardClass || ''} ${plan.opacity || ''} flex h-full flex-col rounded-xl p-6 transition-all`}>
                                {plan.current && <div className="pointer-events-none absolute inset-0 bg-[#00f0ff]/5" />}
                                <h4 className={`relative z-10 mb-2 flex items-center justify-between font-['Sora'] text-[24px] leading-8 font-semibold ${plan.titleClass}`}>
                                    {plan.name}
                                    {plan.verified && <Icon className="!text-sm text-[#00f0ff]">verified</Icon>}
                                </h4>
                                <p className="relative z-10 mb-6 text-2xl font-bold">{plan.price}<span className="text-sm font-normal text-[#b9cacb]">/mo</span></p>
                                <ul className={`relative z-10 mb-8 flex-1 space-y-3 text-sm ${plan.current ? 'text-[#e1e2eb]' : 'text-[#b9cacb]'}`}>
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-2"><Icon className={`mt-0.5 !text-sm ${plan.iconClass}`}>done</Icon>{feature}</li>
                                    ))}
                                </ul>
                                <button className={`relative z-10 w-full rounded border py-2 transition-colors ${plan.buttonClass}`}>{plan.action}</button>
                            </article>
                        ))}
                    </div>
                </section>

                <section>
                    <h3 className="mb-6 font-['Sora'] text-[24px] leading-8 font-semibold">Invoice History</h3>
                    <div className={`${glassPanel} overflow-x-auto rounded-xl`}>
                        <table className="w-full text-left font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em]">
                            <thead className="border-b border-white/10 bg-[#272a31]/30">
                                <tr>
                                    {['Date', 'Invoice ID', 'Amount', 'Status', 'Action'].map((heading) => (
                                        <th key={heading} className={`p-4 font-medium text-[#b9cacb] ${heading === 'Action' ? 'text-right' : ''}`}>{heading}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {invoices.map((invoice) => (
                                    <tr key={invoice.id} className="transition-colors hover:bg-white/5">
                                        <td className="p-4">{invoice.date}</td>
                                        <td className="p-4 text-[#b9cacb]">{invoice.id}</td>
                                        <td className="p-4">{invoice.amount}</td>
                                        <td className="p-4"><span className="rounded border border-[#00f0ff]/20 bg-[#00f0ff]/10 px-2 py-1 text-xs text-[#00f0ff]">Paid</span></td>
                                        <td className="p-4 text-right">
                                            <button className="ml-auto flex items-center gap-1 text-[#b9cacb] transition-colors hover:text-[#00dbe9]"><Icon className="!text-sm">download</Icon>PDF</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>

            <footer className="mx-auto mt-auto flex w-full max-w-[1280px] flex-col items-center justify-between border-t border-white/5 bg-transparent px-4 py-8 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] text-[#00dbe9] md:flex-row md:px-12">
                <p className="mb-4 text-[#b9cacb] md:mb-0">&copy; 2024 Zamaron Protocol. All rights reserved.</p>
                <ul className="flex flex-wrap justify-center gap-6">
                    {['Terms of Service', 'Privacy Policy', 'Documentation', 'Community'].map((item) => (
                        <li key={item}><a className="text-[#849495] opacity-80 transition-all hover:text-[#00dbe9] hover:opacity-100" href="#">{item}</a></li>
                    ))}
                </ul>
            </footer>
        </div>
    );
}
