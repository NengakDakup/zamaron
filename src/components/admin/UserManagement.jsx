import { useState } from 'react';
import AdminHeader from './AdminHeader';

const activities = [
    {
        time: '14:22:05',
        icon: 'edit_note',
        iconClass: 'bg-[#00f0ff]/10 text-[#00dbe9]',
        title: 'Solidity Module updated',
        description: 'Modified: Gas Optimization Techniques',
        badge: 'COMMIT: #f29a1',
        badgeClass: 'bg-white/5 border-white/10 text-[#b9cacb]'
    },
    {
        time: '12:10:44',
        icon: 'publish',
        iconClass: 'bg-[#b600f8]/10 text-[#ebb2ff]',
        title: 'New Quiz Published',
        description: 'Course: Bitcoin Whitepaper Analysis',
        badge: 'LIVE',
        badgeClass: 'bg-green-500/10 border-green-500/20 text-green-400'
    },
    {
        time: '09:45:12',
        icon: 'person_add',
        iconClass: 'bg-[#32353c]/20 text-[#b9cacb]',
        title: 'Collaborator Joined',
        description: 'Elena Vance added to ZK-Proofs Module',
        badge: 'ACCESS: WRITER',
        badgeClass: 'bg-white/5 border-white/10 text-[#b9cacb]'
    }
];

function MaterialIcon({ children, className = '', filled = false }) {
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

export default function UserManagement() {
    const glassPanel = 'backdrop-blur-[20px] bg-white/[0.05] border border-white/10';
    const cardHover = 'transition-[background-color,border-color] duration-300 hover:bg-white/[0.08] hover:border-[#00f0ff]/30';

    const [isScrolled, setIsScrolled] = useState(false);
    const handleScroll = (e) => {
        setIsScrolled(e.target.scrollTop > 10);
    };

    return (
        <div className="flex-1 flex flex-col h-full min-w-0 relative z-10 overflow-hidden text-left select-none selection:bg-[#00f0ff] selection:text-[#006970]">
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                <div className="absolute inset-0 [background-image:radial-gradient(circle_at_20%_30%,rgba(182,0,248,0.05)_0%,transparent_40%),radial-gradient(circle_at_80%_70%,rgba(0,219,233,0.05)_0%,transparent_40%)]" />
                <div className="absolute top-1/4 left-1/4 w-px h-px shadow-[0_0_150px_100px_#00dbe9] opacity-30" />
                <div className="absolute bottom-1/4 right-1/4 w-px h-px shadow-[0_0_150px_100px_#b600f8] opacity-30" />
                <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
                    <defs>
                        <pattern id="course-grid" width="100" height="100" patternUnits="userSpaceOnUse">
                            <path d="M 100 0 L 0 0 0 100" fill="none" stroke="white" strokeWidth="0.5" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#course-grid)" />
                </svg>
            </div>

            <AdminHeader isScrolled={isScrolled} searchPlaceholder="Search modules..." />

            <main onScroll={handleScroll} className="custom-feed-scroll flex-1 overflow-y-auto px-12 pb-12 pt-32 h-full box-border">
                <div className="mx-auto max-w-[1280px] space-y-8">
                    <div className="flex items-end justify-between gap-6">
                        <div>
                            <h2 className="font-['Sora'] text-[32px] leading-10 font-semibold text-[#e1e2eb]">Course Management</h2>
                            <p className="text-[18px] leading-7 text-[#b9cacb]">Design, orchestrate, and deploy premium academy modules.</p>
                        </div>
                        <button className="flex shrink-0 items-center gap-2 rounded-xl bg-[#00dbe9] px-6 py-3 font-bold text-[#00363a] shadow-[0_0_15px_rgba(0,219,233,0.3)] transition-all hover:brightness-110 active:scale-95">
                            <MaterialIcon>add</MaterialIcon>
                            <span>Create Module</span>
                        </button>
                    </div>

                    <div className="grid grid-cols-12 gap-8">
                        <div className="col-span-8 space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <article className={`${glassPanel} ${cardHover} group relative cursor-pointer overflow-hidden rounded-2xl p-6`}>
                                    <div className="absolute right-0 top-0 p-4">
                                        <span className="flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] text-green-400">
                                            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                                            Published
                                        </span>
                                    </div>
                                    <div className="flex h-full flex-col">
                                        <div className="mb-4">
                                            <MaterialIcon className="mb-2 !text-4xl text-[#00f0ff]">token</MaterialIcon>
                                            <h3 className="font-['Sora'] text-[24px] leading-8 font-semibold">DeFi Architecture 101</h3>
                                            <p className="mt-2 line-clamp-2 text-[16px] leading-6 text-[#b9cacb]">
                                                Comprehensive guide to liquidity pools, AMMs, and yield farming protocols on Ethereum.
                                            </p>
                                        </div>
                                        <div className="mt-auto flex items-center gap-4 text-[#b9cacb]">
                                            <div className="flex items-center gap-1">
                                                <MaterialIcon className="!text-sm">video_library</MaterialIcon>
                                                <span className="font-['JetBrains_Mono'] text-[14px]">12 Videos</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <MaterialIcon className="!text-sm">quiz</MaterialIcon>
                                                <span className="font-['JetBrains_Mono'] text-[14px]">4 Quizzes</span>
                                            </div>
                                        </div>
                                    </div>
                                </article>

                                <article className={`${glassPanel} ${cardHover} group relative cursor-pointer rounded-2xl p-6`}>
                                    <div className="absolute right-0 top-0 p-4">
                                        <span className="flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] text-amber-400">
                                            <span className="h-2 w-2 rounded-full bg-amber-400" />
                                            Draft
                                        </span>
                                    </div>
                                    <div className="flex h-full flex-col">
                                        <div className="mb-4">
                                            <MaterialIcon className="mb-2 !text-4xl text-[#ebb2ff]">terminal</MaterialIcon>
                                            <h3 className="font-['Sora'] text-[24px] leading-8 font-semibold">Rust for Solana</h3>
                                            <p className="mt-2 line-clamp-2 text-[16px] leading-6 text-[#b9cacb]">
                                                Transitioning from Solidity to Anchor framework and Rust-based smart contracts.
                                            </p>
                                        </div>
                                        <div className="mt-auto flex flex-wrap items-center gap-4 text-[#b9cacb]">
                                            <div className="flex items-center gap-1">
                                                <MaterialIcon className="!text-sm">code</MaterialIcon>
                                                <span className="font-['JetBrains_Mono'] text-[14px]">8 Labs</span>
                                            </div>
                                            <div className="flex items-center gap-1 font-bold text-[#00dbe9]">
                                                <MaterialIcon className="!text-sm">history_edu</MaterialIcon>
                                                <span className="font-['JetBrains_Mono'] text-[14px]">Last edited 2h ago</span>
                                            </div>
                                        </div>
                                    </div>
                                </article>

                                <article className={`${glassPanel} ${cardHover} relative col-span-2 flex cursor-pointer items-center gap-8 rounded-2xl p-6`}>
                                    <div className="h-32 w-48 shrink-0 overflow-hidden rounded-xl border border-white/10">
                                        <img
                                            alt="Blockchain Network Pattern"
                                            className="h-full w-full object-cover"
                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBA9DFI0QA2t0UmEP_112SaMFnBmEQ0GgZnr3uNf3jRXkK0sky6GNUZfMUK1Il_CUeFhnLAx4QYIY4oLLm3vCPZZT4j_wlJjxIOwn57rFwbLAhvZQ90tV5mTTHqlK8LpMiLmFobimyh_w7Y9bR9XPmNj2Dnm5qEIb5rNwEVcFlSEmAF_dE4So6ZythB4yDpR80MwqDz6YmbDpmVI9aZQ0nT6PmDCnmKRSJ14Cojo4QuKoHldpbEolqkeqmpCmB8YyLT5FOVIJSkfk_W"
                                        />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <h3 className="font-['Sora'] text-[24px] leading-8 font-semibold">Zero-Knowledge Proofs</h3>
                                                <p className="mt-1 text-[16px] leading-6 text-[#b9cacb]">
                                                    Deep dive into zk-SNARKs and zk-STARKs for privacy-preserving blockchains.
                                                </p>
                                            </div>
                                            <span className="flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-[#b9cacb]/10 px-3 py-1 font-['JetBrains_Mono'] text-[14px] text-[#b9cacb]">
                                                <span className="h-2 w-2 rounded-full bg-[#b9cacb]" />
                                                Archiving
                                            </span>
                                        </div>
                                        <div className="mt-4 flex items-center gap-6">
                                            <div className="flex -space-x-2">
                                                {['JD', 'AS', '+2'].map((initials, index) => (
                                                    <div
                                                        key={initials}
                                                        className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#10131a] text-[10px] font-bold ${index === 0 ? 'bg-[#00f0ff]/20' : index === 1 ? 'bg-[#b600f8]/20' : 'bg-[#ffccd6]/20'
                                                            }`}
                                                    >
                                                        {initials}
                                                    </div>
                                                ))}
                                            </div>
                                            <span className="font-['JetBrains_Mono'] text-[14px] text-[#b9cacb]">Contributors</span>
                                        </div>
                                    </div>
                                </article>
                            </div>
                        </div>

                        <aside className="col-span-4 space-y-6">
                            <section className={`${glassPanel} rounded-3xl border-[#00f0ff]/20 p-6 shadow-[0_0_40px_rgba(0,219,233,0.05)]`}>
                                <div className="mb-6 flex items-center justify-between">
                                    <h4 className="font-['Sora'] text-[24px] leading-8 font-semibold">Active Editor</h4>
                                    <MaterialIcon className="text-[#00dbe9]">open_in_full</MaterialIcon>
                                </div>
                                <div className="space-y-4">
                                    <div className="rounded-xl border border-white/5 bg-white/5 p-4">
                                        <p className="mb-1 font-['JetBrains_Mono'] text-xs uppercase tracking-[0.05em] text-[#00dbe9]">Current Focus</p>
                                        <h5 className="text-[18px] leading-7 font-bold">Introduction to Wallets</h5>
                                        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                                            <div className="h-full w-2/3 bg-[#00dbe9] shadow-[0_0_10px_rgba(0,219,233,0.5)]" />
                                        </div>
                                        <p className="mt-2 font-['JetBrains_Mono'] text-[11px] text-[#b9cacb]">65% Progress &bull; Chapter 3 of 5</p>
                                    </div>

                                    <div className="grid grid-cols-3 gap-2">
                                        {[
                                            { icon: 'video_call', label: 'Video', color: 'text-[#00dbe9]' },
                                            { icon: 'extension', label: 'Quiz', color: 'text-[#ebb2ff]' },
                                            { icon: 'description', label: 'Text', color: 'text-[#b9cacb]' }
                                        ].map((action) => (
                                            <button key={action.label} className="flex flex-col items-center justify-center rounded-xl border border-white/5 p-3 transition-colors hover:bg-white/10">
                                                <MaterialIcon className={action.color}>{action.icon}</MaterialIcon>
                                                <span className="mt-1 text-[10px] font-bold uppercase">{action.label}</span>
                                            </button>
                                        ))}
                                    </div>

                                    <button className={`${glassPanel} flex w-full items-center justify-center gap-3 rounded-2xl py-4 font-bold text-[#00dbe9] transition-colors hover:bg-white/10`}>
                                        <MaterialIcon>publish</MaterialIcon>
                                        Push to Staging
                                    </button>
                                </div>
                            </section>

                            <section className={`${glassPanel} relative overflow-hidden rounded-3xl p-6`}>
                                <div className="absolute right-0 top-0 h-32 w-32 bg-[#b600f8]/10 blur-[50px]" />
                                <h4 className="relative mb-4 flex items-center gap-2 font-['JetBrains_Mono'] text-[14px] font-bold tracking-[0.05em] text-[#b9cacb]">
                                    <span className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]" />
                                    SECURITY STATUS
                                </h4>
                                <div className="relative space-y-3 font-['JetBrains_Mono'] text-[14px]">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[#b9cacb]">Audit Pass</span>
                                        <span className="text-green-400">98%</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-[#b9cacb]">Malware Scan</span>
                                        <span className="text-green-400">Clean</span>
                                    </div>
                                </div>
                            </section>
                        </aside>
                    </div>

                    <section className={`${glassPanel} overflow-hidden rounded-3xl`}>
                        <div className="flex items-center justify-between border-b border-white/10 p-6">
                            <h3 className="font-['Sora'] text-[24px] leading-8 font-semibold">Recent Course Activity</h3>
                            <div className="flex gap-2">
                                <button className="px-4 py-2 font-['JetBrains_Mono'] text-[14px] text-[#b9cacb] transition-colors hover:text-[#e1e2eb]">All Actions</button>
                                <button className="rounded-full bg-white/5 px-4 py-2 font-['JetBrains_Mono'] text-[14px] text-[#00dbe9]">Edits Only</button>
                            </div>
                        </div>
                        <div className="custom-feed-scroll max-h-[400px] divide-y divide-white/5 overflow-y-auto">
                            {activities.map((activity) => (
                                <div key={activity.time} className="flex items-center gap-6 px-8 py-4 transition-colors hover:bg-white/5">
                                    <span className="w-24 shrink-0 font-['JetBrains_Mono'] text-[14px] text-[#b9cacb]">{activity.time}</span>
                                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${activity.iconClass}`}>
                                        <MaterialIcon>{activity.icon}</MaterialIcon>
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-[16px] leading-6 font-bold">{activity.title}</p>
                                        <p className="truncate font-['JetBrains_Mono'] text-sm text-[#b9cacb]">{activity.description}</p>
                                    </div>
                                    <span className={`shrink-0 rounded border px-2 py-1 text-[10px] font-bold ${activity.badgeClass}`}>{activity.badge}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
