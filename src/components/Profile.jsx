import { useEffect, useRef, useState } from 'react';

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

function GlassPanel({ children, className = '', ...props }) {
    return (
        <div
            className={`border border-white/[0.08] bg-[#1d2026]/60 shadow-[inset_1px_1px_0_rgba(255,255,255,0.05),0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-[16px] transition-all hover:border-[#00dbe9]/30 hover:bg-[#1d2026]/70 ${className}`}
            {...props}
        >
            {children}
        </div>
    );
}

export default function Profile() {
    const [displayName, setDisplayName] = useState('Alex Cipher');
    const [email, setEmail] = useState('alex@zamaron.eth');
    const [bio, setBio] = useState('Blockchain analyst and security researcher.');
    const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
    const [saved, setSaved] = useState(false);
    const savedTimeoutRef = useRef(null);

    useEffect(() => () => {
        window.clearTimeout(savedTimeoutRef.current);
    }, []);

    function handleSave() {
        setSaved(true);
        window.clearTimeout(savedTimeoutRef.current);
        savedTimeoutRef.current = window.setTimeout(() => setSaved(false), 1500);
    }

    const inputClass = "w-full rounded-lg border border-white/10 bg-black/30 px-4 py-3 font-['Geist'] text-[16px] leading-6 text-white outline-none backdrop-blur-md transition-all focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff]/20";
    const profileTabs = [
        { label: 'Personal Info', icon: 'person', href: '#personal-info' },
        { label: 'Security', icon: 'security', href: '#security' },
        { label: 'Wallet Management', icon: 'account_balance_wallet', href: '#wallet-management' }
    ];

    return (
        <div className="relative z-10 flex h-full flex-1 flex-col w-full">
            <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_1px_1px,#00dbe9_1px,transparent_0)] bg-[size:32px_32px] opacity-5" />
            <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-[#00f0ff]/5 to-transparent" />

            <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 pb-12 md:px-6">
                <p className="mb-8 pt-5 text-[16px] leading-6 text-[#b9cacb]">Manage your Elite Protocol profile and security preferences.</p>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="flex flex-col gap-8 lg:col-span-4">
                        <GlassPanel className="group relative scroll-mt-24 flex flex-col items-center overflow-hidden rounded-xl p-8 text-center duration-500" id="wallet-management">
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                            <div className="relative mb-6 h-32 w-32">
                                <div className="absolute inset-0 animate-[spin_10s_linear_infinite] rounded-full border-2 border-[#00f0ff]/30 border-t-transparent" />
                                <div className="absolute inset-2 animate-[spin_15s_linear_infinite_reverse] rounded-full border border-[#b600f8]/20 border-b-transparent" />
                                <img
                                    alt="User Avatar"
                                    className="relative z-10 h-full w-full rounded-full border-4 border-[#10131a] object-cover"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaN5QGxKRY8cWDQV0yJXQA_cFu9RAPAZPsagHlcBhoKUrLYkeOyZ6C74g3v9Ch_HkcdgGhoq129hD7K-GFyWDCGFHMSuBmgTf6PU4hRHuXpjO31v6UvaQKSiirWiL3a9BY3HqI3-HGzzI_qtILIkXmu3aS0FeiTNZivJwxAgR0BDRhwXC-o2p61jhRYjfkl8Zi09_bWslW7B13Cuf-4fCPv55T36r6WeO6Oo0KTJDNknmpmp0IMxp-GOuu4d2qWyB1V6ccRx4mG4oi"
                                />
                                <button aria-label="Edit avatar" className="absolute bottom-1 right-1 z-20 rounded-full bg-[#00f0ff] p-2 text-[#006970] shadow-[0_0_15px_rgba(0,219,233,0.5)] transition-transform hover:scale-110" type="button">
                                    <Icon className="!text-sm leading-none">edit</Icon>
                                </button>
                            </div>
                            <h3 className="relative font-['Sora'] text-[24px] leading-8 font-semibold text-white">Alex Cipher</h3>
                            <p className="relative mb-4 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] text-[#b9cacb]">alex@zamaron.eth</p>
                            <div className="relative mb-6 flex items-center gap-2 rounded-full border border-[#b600f8]/20 bg-[#b600f8]/10 px-4 py-2">
                                <div className="h-2 w-2 rounded-full bg-[#ebb2ff] shadow-[0_0_8px_#ebb2ff]" />
                                <span className="font-['JetBrains_Mono'] text-xs tracking-wider text-[#ebb2ff] uppercase">Level 7 Archon</span>
                            </div>
                            <div className="relative flex w-full items-center justify-between rounded-lg border border-white/5 bg-black/40 p-4 font-['JetBrains_Mono'] text-xs tracking-[0.05em] transition-colors group-hover:border-[#00f0ff]/20">
                                <span className="mr-2 truncate text-[#b9cacb]">0x71C...39B2</span>
                                <button aria-label="Copy wallet address" className="text-[#00f0ff] transition-colors hover:text-white" type="button"><Icon className="!text-[18px]">content_copy</Icon></button>
                            </div>
                        </GlassPanel>

                        <GlassPanel className="overflow-hidden rounded-xl p-3">
                            <nav aria-label="Settings sections" className="flex flex-col gap-1">
                                {profileTabs.map((tab) => (
                                    <a
                                        className="flex items-center gap-3 rounded-lg px-4 py-3 text-[#b9cacb] transition-colors hover:bg-[#00f0ff]/10 hover:text-[#00f0ff]"
                                        href={tab.href}
                                        key={tab.href}
                                    >
                                        <Icon className="!text-[20px]">{tab.icon}</Icon>
                                        <span className="font-['JetBrains_Mono'] text-sm">{tab.label}</span>
                                    </a>
                                ))}
                            </nav>
                        </GlassPanel>
                    </div>

                    <div className="flex flex-col gap-8 lg:col-span-8">
                        <GlassPanel className="scroll-mt-24 rounded-xl p-8" id="personal-info">
                            <div className="mb-6 border-b border-white/5 pb-4">
                                <h3 className="flex items-center gap-3 font-['Sora'] text-[24px] leading-8 font-semibold text-white"><Icon className="text-[#00f0ff]">person</Icon>Personal Information</h3>
                                <p className="mt-1 text-sm text-[#b9cacb]">Update your basic profile details.</p>
                            </div>
                            <form className="space-y-6" onSubmit={(event) => event.preventDefault()}>
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <label className="font-['JetBrains_Mono'] text-xs tracking-widest text-[#b9cacb] uppercase" htmlFor="display-name">Display Name</label>
                                        <input className={inputClass} id="display-name" onChange={(event) => setDisplayName(event.target.value)} type="text" value={displayName} />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="font-['JetBrains_Mono'] text-xs tracking-widest text-[#b9cacb] uppercase" htmlFor="profile-email">Email Address</label>
                                        <input className={inputClass} id="profile-email" onChange={(event) => setEmail(event.target.value)} type="email" value={email} />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="font-['JetBrains_Mono'] text-xs tracking-widest text-[#b9cacb] uppercase" htmlFor="profile-bio">Bio</label>
                                    <textarea className={`${inputClass} resize-none`} id="profile-bio" onChange={(event) => setBio(event.target.value)} rows="3" value={bio} />
                                </div>
                                <div className="flex justify-end pt-4">
                                    <button className="rounded border border-[#00f0ff]/30 bg-[#00f0ff]/10 px-8 py-2.5 font-['JetBrains_Mono'] text-sm tracking-[0.05em] text-[#00f0ff] shadow-[0_0_10px_rgba(0,219,233,0.1)] transition-all hover:bg-[#00f0ff] hover:text-[#006970] hover:shadow-[0_0_20px_rgba(0,219,233,0.3)]" onClick={handleSave} type="button">
                                        {saved ? 'Saved' : 'Save Changes'}
                                    </button>
                                </div>
                            </form>
                        </GlassPanel>

                        <GlassPanel className="scroll-mt-24 rounded-xl p-8" id="security">
                            <div className="mb-6 border-b border-white/5 pb-4">
                                <h3 className="flex items-center gap-3 font-['Sora'] text-[24px] leading-8 font-semibold text-white"><Icon className="text-[#00f0ff]">security</Icon>Security</h3>
                                <p className="mt-1 text-sm text-[#b9cacb]">Manage your authentication and account safety.</p>
                            </div>
                            <div className="space-y-6">
                                <div className="flex items-center justify-between rounded-lg border border-white/5 bg-black/20 p-5">
                                    <div>
                                        <h4 className="text-[16px] leading-6 font-medium text-white">Two-Factor Authentication (2FA)</h4>
                                        <p className="mt-1 font-['JetBrains_Mono'] text-xs tracking-[0.05em] text-[#b9cacb]">Add an extra layer of security to your account.</p>
                                    </div>
                                    <label className="relative inline-flex cursor-pointer items-center">
                                        <input checked={twoFactorEnabled} className="peer sr-only" onChange={(event) => setTwoFactorEnabled(event.target.checked)} type="checkbox" />
                                        <span className="relative h-6 w-11 rounded-full bg-[#32353c] shadow-[0_0_10px_rgba(0,219,233,0.3)] transition-colors after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all peer-checked:bg-[#00f0ff] peer-checked:after:translate-x-full peer-checked:after:border-white" />
                                    </label>
                                </div>
                                <div className="flex flex-col justify-between gap-4 rounded-lg border border-white/5 bg-black/20 p-5 sm:flex-row sm:items-center">
                                    <div>
                                        <h4 className="text-[16px] leading-6 font-medium text-white">Password</h4>
                                        <p className="mt-1 font-['JetBrains_Mono'] text-xs tracking-[0.05em] text-[#b9cacb]">Last changed 3 months ago.</p>
                                    </div>
                                    <button className="whitespace-nowrap rounded border border-white/10 px-5 py-2 font-['JetBrains_Mono'] text-xs tracking-[0.05em] text-[#e1e2eb] transition-all hover:border-white/30 hover:bg-white/5" type="button">Change Password</button>
                                </div>
                            </div>
                        </GlassPanel>
                    </div>
                </div>
            </main>
        </div>
    );
}
