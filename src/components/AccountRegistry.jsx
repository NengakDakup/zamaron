import { useState } from 'react';
import { Link } from 'react-router-dom';

const accounts = [
    {
        initials: 'Z1',
        id: 'ZMR-9923',
        alias: 'Cipher_Wraith',
        level: 'Archon Prime',
        wallet: '0x71C...39B2',
        active: '2m 14s ago',
        node: 'Mainnet-Alpha',
        status: 'Active',
        primary: true,
        pulse: true
    },
    {
        initials: 'Z2',
        id: 'ZMR-4105',
        alias: 'Neon_Scribe',
        level: 'Sentinel',
        wallet: '0x3A2...9E01',
        active: '1h 45m ago',
        node: 'Node-7 Cluster',
        status: 'Active'
    },
    {
        initials: 'Z3',
        id: 'ZMR-1102',
        alias: 'Suspected_Leak',
        level: 'Blacklisted',
        wallet: '0x88D...001F',
        active: '14d ago',
        node: 'Auto-Locked',
        status: 'Suspended',
        suspended: true
    },
    {
        initials: 'Z4',
        id: 'ZMR-5520',
        alias: 'Proxy_Lancer',
        level: 'Sentinel',
        wallet: '0xC11...44A3',
        active: 'Just Now',
        node: 'Validator-9',
        status: 'Active',
        pulse: true
    },
    {
        initials: 'Z5',
        id: 'ZMR-8801',
        alias: 'Ghost_Shell',
        level: 'Novice',
        wallet: '0x22F...11E8',
        active: '6h ago',
        node: 'Public Node',
        status: 'Active'
    }
];

const insights = [
    { label: 'Active Guardians', value: '12,402', detail: '+12.4% from last cycle', icon: 'group', color: 'text-[#dbfcff]' },
    { label: 'System Health', value: '99.98%', detail: 'Status: Optimal', icon: 'analytics', color: 'text-[#dbfcff]' },
    { label: 'Suspended Nodes', value: '142', detail: '-3.1% since patch', icon: 'error_outline', color: 'text-[#ffb4ab]', error: true }
];

function Icon({ children, className = '' }) {
    return <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>{children}</span>;
}

export default function AccountRegistry({ embedded = false }) {
    const [selectedAccounts, setSelectedAccounts] = useState([]);
    const [guardianRank, setGuardianRank] = useState('All Levels');
    const [riskStatus, setRiskStatus] = useState('All Status');

    const allSelected = selectedAccounts.length === accounts.length;
    const glassPanel = 'backdrop-blur-[20px] bg-white/[0.05] border border-white/10';

    const toggleAll = () => {
        setSelectedAccounts(allSelected ? [] : accounts.map((account) => account.id));
    };

    const toggleAccount = (id) => {
        setSelectedAccounts((current) => (
            current.includes(id) ? current.filter((accountId) => accountId !== id) : [...current, id]
        ));
    };

    return (
        <div className={`relative z-10 flex w-full flex-1 flex-col ${embedded ? 'min-h-[calc(100vh-4rem)]' : 'min-h-screen'}`}>
            <div className="pointer-events-none absolute inset-0 z-0 opacity-20">
                <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-[#dbfcff]/20 blur-[120px]" />
                <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-[#ebb2ff]/10 blur-[100px]" />
            </div>

            {!embedded && <aside className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-white/10 bg-[#10131a]/95 py-8 backdrop-blur-[20px]">
                <div className="mb-8 flex items-center gap-3 px-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00f0ff]/30 bg-[#00f0ff]/10 text-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                        <Icon>shield_lock</Icon>
                    </div>
                    <div>
                        <h2 className="font-['Sora'] text-lg font-bold text-[#e1e2eb]">Zamaron Vault</h2>
                        <p className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest text-[#849495]">Global Registry</p>
                    </div>
                </div>
                <nav className="flex flex-1 flex-col gap-2 px-4">
                    <Link className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-[#b9cacb] transition-colors hover:bg-white/5 hover:text-white" to="/dashboard">
                        <Icon>dashboard</Icon> Dashboard
                    </Link>
                    <Link className="flex items-center gap-3 rounded-lg border-l-2 border-[#00f0ff] bg-[#00f0ff]/10 px-4 py-3 text-sm font-medium text-[#00f0ff] shadow-[inset_20px_0_40px_-20px_rgba(0,240,255,0.1)]" to="/account-registry">
                        <Icon>lock</Icon> Account Registry
                    </Link>
                    <Link className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-[#b9cacb] transition-colors hover:bg-white/5 hover:text-white" to="/scan">
                        <Icon>radar</Icon> Threat Map
                    </Link>
                    <Link className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-[#b9cacb] transition-colors hover:bg-white/5 hover:text-white" to="/billing">
                        <Icon>account_balance_wallet</Icon> Ledger
                    </Link>
                </nav>
                <div className="mt-auto px-4">
                    <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#ffb4ab]/30 bg-[#93000a]/20 px-4 py-3 text-xs font-bold uppercase tracking-widest text-[#ffb4ab] transition-colors hover:bg-[#93000a]/40">
                        <Icon className="!text-sm">emergency</Icon> Lockdown
                    </button>
                </div>
            </aside>}

            <div className={`relative flex flex-1 flex-col ${!embedded ? 'ml-64' : ''}`}>
                {!embedded && <header className="sticky top-0 z-40 flex h-20 w-full items-center justify-between border-b border-white/10 bg-[#10131a]/80 px-8 backdrop-blur-[20px]">
                    <div className="flex items-center gap-4">
                        <h1 className="font-['Sora'] text-2xl font-bold text-[#e1e2eb]">Account Registry</h1>
                        <div className="hidden h-6 w-px bg-white/10 md:block" />
                        <span className="hidden rounded-full border border-[#00f0ff]/30 bg-[#00f0ff]/10 px-3 py-1 font-['JetBrains_Mono'] text-xs text-[#00dbe9] md:block">
                            Level 5 Clearance
                        </span>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="relative hidden md:block">
                            <Icon className="absolute left-3 top-1/2 !text-sm -translate-y-1/2 text-[#849495]">search</Icon>
                            <input
                                className="w-64 rounded-full border border-white/10 bg-black/20 py-2 pl-9 pr-4 font-['JetBrains_Mono'] text-sm outline-none transition-colors placeholder:text-[#849495] focus:border-[#00f0ff] focus:bg-black/40"
                                placeholder="Search accounts by ID..."
                                type="text"
                            />
                        </div>
                        <button aria-label="Notifications" className="text-[#849495] transition-colors hover:text-white">
                            <Icon>notifications</Icon>
                        </button>
                        <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-[#00f0ff]/50">
                            <img alt="User profile" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlN9S18axX9GgztiFcUoO02IX11bwip49_pIJdUelmwLk2fiv8FdU3IULd57j6DccZdzPXtXmiwAq5N3IIJ8G8070kkLlk5cyhxvQdG0wN4Iaa3xCS81lrQ1eba_Xh43Fz_QxEih_dLHBbh9s2pmTRJkIZhIgpkW6po4KGfNesHUz1r7rRSIDlmUcEIaBhyEO_S5RATcK0mk3-TjNKeHmhA96-5c2WcjD4uwmQFGlNiHl0w0JwXhqTVJyJ9XRIgGjL23JmqUR4FUhF" />
                        </div>
                    </div>
                </header>}

                <main className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-6 p-4 md:p-12 md:pt-12">
                    <section className="flex flex-col items-end justify-between gap-4 md:flex-row">
                        <div className="flex flex-wrap items-center gap-3">
                            <label className="flex flex-col gap-2">
                                <span className="font-['JetBrains_Mono'] text-[10px] uppercase text-[#849495]">Guardian Rank</span>
                                <select
                                    value={guardianRank}
                                    onChange={(event) => setGuardianRank(event.target.value)}
                                    className="h-10 w-44 rounded-lg border border-white/10 bg-[#191c22] px-4 font-['JetBrains_Mono'] text-sm text-[#e1e2eb] outline-none focus:ring-1 focus:ring-[#dbfcff]"
                                >
                                    {['All Levels', 'Archon', 'Sentinel', 'Novice'].map((option) => <option key={option}>{option}</option>)}
                                </select>
                            </label>
                            <label className="flex flex-col gap-2">
                                <span className="font-['JetBrains_Mono'] text-[10px] uppercase text-[#849495]">Risk Status</span>
                                <select
                                    value={riskStatus}
                                    onChange={(event) => setRiskStatus(event.target.value)}
                                    className="h-10 w-44 rounded-lg border border-white/10 bg-[#191c22] px-4 font-['JetBrains_Mono'] text-sm text-[#e1e2eb] outline-none focus:ring-1 focus:ring-[#dbfcff]"
                                >
                                    {['All Status', 'Active', 'Suspended', 'Under Review'].map((option) => <option key={option}>{option}</option>)}
                                </select>
                            </label>
                            <div className="flex flex-col gap-2">
                                <span className="font-['JetBrains_Mono'] text-[10px] uppercase text-[#849495]">Date Range</span>
                                <button className="flex h-10 w-44 items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#191c22] px-4 font-['JetBrains_Mono'] text-sm text-[#b9cacb]">
                                    <Icon className="!text-sm">calendar_today</Icon>
                                    Last 30 Cycles
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            <button className={`${glassPanel} flex h-10 items-center gap-2 rounded-lg px-3 font-['JetBrains_Mono'] text-xs transition-colors hover:bg-white/10`}>
                                <Icon className="!text-sm">mail</Icon>
                                Bulk Message
                            </button>
                            <button className={`${glassPanel} flex h-10 items-center gap-2 rounded-lg border-[#ffb4ab]/30 px-3 font-['JetBrains_Mono'] text-xs text-[#ffb4ab] transition-colors hover:bg-[#ffb4ab]/10`}>
                                <Icon className="!text-sm">block</Icon>
                                Suspend
                            </button>
                            <button className="flex h-10 items-center gap-2 rounded-lg border border-white/10 bg-[#363940]/50 px-3 font-['JetBrains_Mono'] text-xs transition-colors hover:bg-[#363940]">
                                <Icon className="!text-sm">download</Icon>
                                Export .CSV
                            </button>
                        </div>
                    </section>

                    <section className={`${glassPanel} relative flex flex-1 flex-col overflow-hidden rounded-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]`}>
                        <div className="pointer-events-none absolute inset-0 rounded-[inherit] border border-white/10" />
                        <div className="overflow-auto flex-1">
                            <table className="w-full border-collapse text-left">
                                <thead>
                                    <tr className="border-b border-white/10 bg-white/5">
                                        <th className="w-12 p-4 text-center">
                                            <input checked={allSelected} onChange={toggleAll} className="rounded border-white/20 bg-transparent text-[#dbfcff]" type="checkbox" />
                                        </th>
                                        {['User ID / Alias', 'Guardian Level', 'Wallet Address', 'Last Active', 'Status', 'Actions'].map((heading) => (
                                            <th
                                                key={heading}
                                                className={`p-4 font-['JetBrains_Mono'] text-xs uppercase tracking-widest text-[#849495] ${heading === 'Status' ? 'text-center' : heading === 'Actions' ? 'text-right' : ''
                                                    }`}
                                            >
                                                {heading}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5 font-['JetBrains_Mono']">
                                    {accounts.map((account) => (
                                        <tr
                                            key={account.id}
                                            className={`group transition-colors hover:bg-white/5 ${account.suspended ? 'bg-[#ffb4ab]/5' : ''}`}
                                        >
                                            <td className="p-4 text-center">
                                                <input
                                                    checked={selectedAccounts.includes(account.id)}
                                                    onChange={() => toggleAccount(account.id)}
                                                    className="rounded border-white/20 bg-transparent text-[#dbfcff]"
                                                    type="checkbox"
                                                />
                                            </td>
                                            <td className="p-4">
                                                <div className={`flex items-center gap-3 ${account.suspended ? 'opacity-60' : ''}`}>
                                                    <div className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold ${account.primary
                                                        ? 'border-[#dbfcff]/40 bg-[#dbfcff]/20 text-[#dbfcff]'
                                                        : account.suspended
                                                            ? 'border-[#ffb4ab]/40 bg-[#ffb4ab]/20 text-[#ffb4ab]'
                                                            : 'border-white/10 bg-[#363940] text-[#849495]'
                                                        }`}>
                                                        {account.initials}
                                                    </div>
                                                    <div>
                                                        <div className={`font-bold text-[#e1e2eb] ${account.suspended ? 'line-through' : ''}`}>{account.id}</div>
                                                        <div className={`text-[10px] ${account.suspended ? 'text-[#ffb4ab]' : 'text-[#849495]'}`}>{account.alias}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className={`p-4 ${account.suspended ? 'opacity-60' : ''}`}>
                                                <span className={`rounded border px-2 py-0.5 text-[10px] font-bold uppercase ${account.primary
                                                    ? 'border-[#dbfcff]/30 bg-[#dbfcff]/10 text-[#00dbe9]'
                                                    : account.suspended
                                                        ? 'border-[#ffb4ab]/30 bg-[#93000a] text-[#ffdad6]'
                                                        : 'border-white/10 bg-[#363940] text-[#849495]'
                                                    }`}>
                                                    {account.level}
                                                </span>
                                            </td>
                                            <td className={`p-4 ${account.suspended ? 'opacity-60' : ''}`}>
                                                <code className="text-xs text-[#849495] transition-colors group-hover:text-[#dbfcff]">{account.wallet}</code>
                                            </td>
                                            <td className={`p-4 ${account.suspended ? 'opacity-60' : ''}`}>
                                                <div className="text-xs text-[#e1e2eb]">{account.active}</div>
                                                <div className="text-[10px] text-[#849495]">{account.node}</div>
                                            </td>
                                            <td className="p-4 text-center">
                                                <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-bold uppercase ${account.suspended
                                                    ? 'border-[#ffb4ab]/20 bg-[#93000a]/50 text-[#ffb4ab] shadow-[0_0_8px_rgba(255,180,171,0.4)]'
                                                    : `border-[#dbfcff]/20 bg-[#dbfcff]/10 text-[#dbfcff] ${account.primary ? 'shadow-[0_0_8px_rgba(0,219,233,0.4)]' : ''}`
                                                    }`}>
                                                    <span className={`h-1.5 w-1.5 rounded-full ${account.suspended ? 'bg-[#ffb4ab]' : `bg-[#dbfcff] ${account.pulse ? 'animate-pulse' : ''}`}`} />
                                                    {account.status}
                                                </div>
                                            </td>
                                            <td className="p-4 text-right">
                                                <button
                                                    aria-label={account.suspended ? `Restore ${account.id}` : `Actions for ${account.id}`}
                                                    className={`p-1 transition-colors ${account.suspended ? 'text-[#849495] hover:text-[#ffb4ab]' : 'text-[#849495] hover:text-[#dbfcff]'}`}
                                                >
                                                    <Icon>{account.suspended ? 'settings_backup_restore' : 'more_vert'}</Icon>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-auto flex items-center justify-between border-t border-white/10 bg-white/5 px-4 py-2">
                            <span className="font-['JetBrains_Mono'] text-xs text-[#849495]">Displaying 1-5 of 12,402 Accounts</span>
                            <div className="flex items-center gap-2">
                                <button className={`${glassPanel} rounded p-2 transition-colors hover:bg-white/10`}><Icon className="!text-sm">chevron_left</Icon></button>
                                <button className="rounded bg-[#dbfcff] px-3 py-1 font-['JetBrains_Mono'] text-xs font-bold text-[#00363a]">1</button>
                                {[2, 3].map((page) => <button key={page} className="rounded px-3 py-1 font-['JetBrains_Mono'] text-xs transition-colors hover:bg-white/10">{page}</button>)}
                                <span className="px-2 text-[#849495]">...</span>
                                <button className="rounded px-3 py-1 font-['JetBrains_Mono'] text-xs transition-colors hover:bg-white/10">248</button>
                                <button className={`${glassPanel} rounded p-2 transition-colors hover:bg-white/10`}><Icon className="!text-sm">chevron_right</Icon></button>
                            </div>
                        </div>
                    </section>

                    <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {insights.map((insight) => (
                            <article key={insight.label} className={`${glassPanel} relative flex min-h-[160px] flex-col justify-between rounded-xl p-6 lg:p-8`}>
                                <div className="mb-4 flex items-start justify-between">
                                    <span className="font-['JetBrains_Mono'] text-[12px] uppercase tracking-widest text-[#849495]">{insight.label}</span>
                                    <Icon className={`${insight.color} !text-3xl`}>{insight.icon}</Icon>
                                </div>
                                <div>
                                    <div className="font-['Sora'] text-[36px] leading-10 font-semibold text-[#e1e2eb]">{insight.value}</div>
                                    <div className={`mt-2 font-['JetBrains_Mono'] text-[12px] ${insight.error ? 'text-[#ffb4ab]' : 'text-[#dbfcff]'}`}>{insight.detail}</div>
                                </div>
                            </article>
                        ))}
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

                <button aria-label="Add account" className="fixed bottom-10 right-8 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#00f0ff] text-[#006970] shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-transform hover:scale-110 active:scale-95">
                    <Icon>add</Icon>
                </button>
            </div>
        </div>
    );
}
