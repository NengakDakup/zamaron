import { useEffect, useRef, useState } from 'react';
import AdminHeader from './AdminHeader';

export default function UserDetails() {
    const [isAccountActive, setIsAccountActive] = useState(true);
    const [isScrolled, setIsScrolled] = useState(false);
    const scrollContainerRef = useRef(null);
    const whitelistAddresses = [
        { address: '0x71C...4E2A', full: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F', status: 'ACTIVE', type: 'currency_bitcoin', accent: 'bg-primary-container/10 text-primary-fixed-dim' },
        { address: '0x992...F091', full: '0x9924b13F70476483120C2807e44923f03b5A7606', status: 'ACTIVE', type: 'token', accent: 'bg-secondary-container/10 text-secondary' },
        { address: '0xA23...88BC', full: '0xA2322290DD307831d408e20339f833213c200287', status: 'PENDING', type: 'wallet', accent: 'bg-white/5 text-on-surface-variant' }
    ];

    const securityLogs = [
        { date: '2023.10.24 14:02', event: 'Hardware Key Refresh', impact: '+2.5', isPositive: true },
        { date: '2023.10.21 09:15', event: 'New Wallet Whitelisted', impact: '+0.8', isPositive: true },
        { date: '2023.10.18 22:44', event: 'Failed MFA Attempt', impact: '-1.2', isPositive: false },
        { date: '2023.10.15 11:30', event: 'Password Policy Compliance', impact: '+5.0', isPositive: true }
    ];

    useEffect(() => {
        const scrollContainer = scrollContainerRef.current;
        if (!scrollContainer) return undefined;

        const updateHeader = () => {
            setIsScrolled(scrollContainer.scrollTop > 10);
        };

        updateHeader();
        scrollContainer.addEventListener('scroll', updateHeader, { passive: true });

        return () => scrollContainer.removeEventListener('scroll', updateHeader);
    }, []);

    const cardHoverStyles = "transition-[background-color,border-color] duration-300 hover:bg-white/[0.08] hover:border-[#00f0ff]/40";

    return (
        <div className="flex-1 flex flex-col h-full min-w-0 relative z-10 overflow-hidden text-left select-none">

            {/* Full-screen atmospheric background from the HTML reference. */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#b600f8]/20 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#00f0ff]/10 rounded-full blur-[150px]"></div>
                <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle,rgba(0,219,233,0.1)_1px,transparent_1px)] [background-size:40px_40px]"></div>
            </div>
            {/* Header stays inside the workspace so the right-side actions cannot overflow the viewport. */}
            <AdminHeader isScrolled={isScrolled} searchPlaceholder="Search operations..." />

            {/* WORKSPACE SCROLL VIEWPORT LAYER */}
            <main
                ref={scrollContainerRef}
                className="relative z-10 flex-1 overflow-y-auto px-12 pt-32 pb-20 space-y-10 box-border h-full custom-scrollbar"
            >

                {/* User Profile Header Section */}
                <section className="flex flex-col md:flex-row gap-8 items-start w-full relative">
                    <div className="relative shrink-0 group">
                        <div className="w-32 h-32 rounded-3xl overflow-hidden backdrop-blur-[40px] bg-white/[0.08] border border-[#00f0ff]/30 p-1 shadow-[0_0_15px_rgba(0,219,233,0.3)] transition-all duration-300 group-hover:scale-105">
                            <img alt="Alex Cipher Profile" className="w-full h-full object-cover rounded-2xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7E0HgoqZLcunSax09AatcrqAECuHlNTjK2zkGSzMT5TgmN9273dydN9z2aUXrTURIQbaF0nsyIo70BCD-N2fNxWIUKtIFFqhVKfEkZ9cwhloRCioIC6KdE72CYsZtrgc-DmESnmGLamNXYnoQqyOaoJBlXh0J08pUVlaP53LYVX9QZLG_uE-0hIU4g1pSBr9sZUUGIuXRjF_sOrFz0I4R8ndJJgMjJksIbNBgRUmvbb6twVyKCO6Z6qFWq64o3nllJEufPbJfJ_hS" />
                        </div>
                        <div className="absolute -bottom-2 -right-2 backdrop-blur-[20px] bg-white/[0.05] px-3 py-1 rounded-full flex items-center gap-1.5 border border-[#00f0ff]/30">
                            <span className="w-2 h-2 rounded-full bg-[#00dbe9] animate-pulse"></span>
                            <span className="text-[10px] font-['JetBrains_Mono'] text-[#00dbe9] font-bold">ONLINE</span>
                        </div>
                    </div>

                    <div className="flex-1 text-left">
                        <div className="flex items-center gap-4 mb-2">
                            <h1 className="text-[32px] font-bold text-[#dbfcff] font-['Sora'] leading-tight">Alex Cipher</h1>
                            <span className="backdrop-blur-[20px] bg-white/[0.05] border border-[#00f0ff]/20 px-3 py-0.5 rounded-full font-['JetBrains_Mono'] text-[12px] font-medium">UID: ZM-99204-X</span>
                        </div>
                        <p className="text-[18px] text-[#b9cacb] max-w-2xl mb-4 leading-relaxed font-normal">Senior Cryptographic Auditor specializing in zero-knowledge proofs and multi-signature security protocols. Managed over 14 nodes since Epoch 84.</p>

                        <div className="flex flex-wrap gap-3">
                            <div className="backdrop-blur-[20px] bg-white/[0.05] border border-white/10 px-3 py-1.5 rounded-xl flex items-center gap-2">
                                <span className="material-symbols-outlined text-[#00dbe9] text-sm">verified_user</span>
                                <span className="font-['JetBrains_Mono'] text-xs text-[#e1e2eb]">KYC LEVEL 3</span>
                            </div>
                            <div className="backdrop-blur-[20px] bg-white/[0.05] border border-white/10 px-3 py-1.5 rounded-xl flex items-center gap-2">
                                <span className="material-symbols-outlined text-[#ffb1c3] text-sm">history_edu</span>
                                <span className="font-['JetBrains_Mono'] text-xs text-[#e1e2eb]">JOINED AUG 2023</span>
                            </div>
                            <div className="backdrop-blur-[20px] bg-white/[0.05] border border-white/10 px-3 py-1.5 rounded-xl flex items-center gap-2">
                                <span className="material-symbols-outlined text-[#ebb2ff] text-sm">location_on</span>
                                <span className="font-['JetBrains_Mono'] text-xs text-[#e1e2eb]">ZURICH, CH</span>
                            </div>
                        </div>
                    </div>

                    {/* Emergency Control Toggle */}
                    <div className="backdrop-blur-[20px] bg-white/[0.05] border border-white/10 p-6 rounded-2xl border-red-500/20 flex flex-col items-center justify-center gap-4 w-full md:w-64 shrink-0 transition-all duration-300 hover:bg-white/[0.08] hover:border-[#00f0ff]/40">
                        <div className="text-center">
                            <p className="font-['JetBrains_Mono'] text-[#ffb4ab] text-[10px] font-bold uppercase tracking-widest mb-1">Critical Control</p>
                            <p className="text-sm font-bold text-white uppercase">{isAccountActive ? 'Account Active' : 'Account Suspended'}</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input checked={isAccountActive} onChange={(e) => setIsAccountActive(e.target.checked)} className="sr-only peer" type="checkbox" />
                            <div className="w-14 h-7 bg-[#93000a]/30 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-[#ffb4ab] after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#00f0ff]/20 peer-checked:after:bg-[#00dbe9]"></div>
                        </label>
                        <button
                            onClick={() => setIsAccountActive(false)}
                            className="w-full py-2 bg-[#93000a] text-[#ffdad6] font-['JetBrains_Mono'] text-xs font-bold rounded-lg transition-all uppercase tracking-wider shadow-[0_0_15px_rgba(255,180,171,0.15)] hover:brightness-110"
                        >
                            Suspend Account
                        </button>
                    </div>
                </section>

                {/* Bento grid panels map */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full">

                    {/* Panel 1: Permission configuration card */}
                    <div className={`md:col-span-8 backdrop-blur-[20px] bg-white/[0.05] border border-white/10 rounded-3xl p-8 overflow-hidden relative group text-left ${cardHoverStyles}`}>

                        <div className="absolute top-0 right-0 p-8 text-white opacity-10 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none z-0 select-none">
                            <span
                                aria-hidden="true"
                                className="material-symbols-outlined !text-[120px] leading-none"
                                style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 48" }}
                            >
                                rule
                            </span>
                        </div>

                        <div className="flex justify-between items-center mb-8 w-full relative z-10">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-[#00dbe9]">admin_panel_settings</span>
                                <h2 className="text-[24px] leading-8 font-semibold text-[#e1e2eb] font-['Sora']">Permission Management</h2>
                            </div>
                            <button className="font-['JetBrains_Mono'] text-xs font-bold text-[#00dbe9] border border-[#00dbe9]/30 px-4 py-1.5 rounded-full hover:bg-[#00dbe9] hover:text-[#00363a] transition-all">
                                Reset Defaults
                            </button>
                        </div>

                        <div className="space-y-4 relative z-10">
                            {[
                                { title: 'Transfer Assets', desc: 'Ability to move tokens between integrated vaults.', icon: 'account_balance_wallet', active: true, color: 'text-[#00dbe9] bg-[#00f0ff]/10', label: 'HIGH PRIVILEGE', opacity: 'opacity-100' },
                                { title: 'Node Configuration', desc: 'Modify staking parameters and node cluster logic.', icon: 'hub', active: true, color: 'text-[#ebb2ff] bg-[#b600f8]/10', label: 'HIGH PRIVILEGE', opacity: 'opacity-100' },
                                { title: 'Credential Override', desc: 'Full override of subordinate user security keys.', icon: 'lock_reset', active: false, color: 'text-[#b9cacb] bg-white/5', label: 'SUPERUSER ONLY', opacity: 'opacity-60' }
                            ].map((row, i) => (
                                <div key={i} className={`flex items-center justify-between p-4 backdrop-blur-[20px] bg-white/[0.05] border border-white/5 rounded-xl hover:bg-white/10 transition-colors ${row.opacity}`}>
                                    <div className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${row.color}`}>
                                            <span className="material-symbols-outlined">{row.icon}</span>
                                        </div>
                                        <div>
                                            <p className="text-[16px] leading-6 font-bold text-[#e1e2eb]">{row.title}</p>
                                            <p className="text-[12px] text-[#b9cacb]">{row.desc}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 shrink-0">
                                        <span className={`font-['JetBrains_Mono'] text-[10px] leading-5 font-medium px-2 py-0.5 rounded ${row.active ? 'text-[#00dbe9] bg-[#00dbe9]/10' : 'text-[#b9cacb] bg-white/10'}`}>{row.label}</span>
                                        <div className={`w-10 h-5 rounded-full relative ${row.active ? 'bg-[#00f0ff]/20' : 'bg-white/10'}`}>
                                            <div className={`absolute top-1 w-3 h-3 rounded-full ${row.active ? 'right-1 bg-[#00dbe9]' : 'left-1 bg-[#b9cacb]'}`}></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Panel 2: Circular gauge layout details */}
                    <div className={`md:col-span-4 backdrop-blur-[20px] bg-white/[0.05] border border-white/10 rounded-3xl p-8 flex flex-col items-center justify-center text-center ${cardHoverStyles}`}>
                        <div className="relative w-48 h-48 flex items-center justify-center mb-6">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle cx="96" cy="96" fill="transparent" r="88" stroke="rgba(255,255,255,0.05)" strokeWidth="12"></circle>
                                <circle cx="96" cy="96" fill="transparent" r="88" stroke="#00dbe9" strokeDasharray="552.92" strokeDashoffset="55.29" strokeLinecap="round" strokeWidth="12"></circle>
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-[48px] leading-[56px] font-bold tracking-[-0.02em] text-[#00dbe9] font-['Sora']">92</span>
                                <span className="font-['JetBrains_Mono'] text-xs leading-5 tracking-[0.05em] font-medium opacity-60 mt-2">SECURITY SCORE</span>
                            </div>
                        </div>
                        <div className="w-full space-y-3">
                            <div className="flex justify-between items-center text-xs font-['JetBrains_Mono'] font-medium">
                                <span className="text-[#b9cacb]">Risk Factor</span>
                                <span className="text-[#00dbe9]">Low</span>
                            </div>
                            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full bg-[#00dbe9] w-[92%]"></div>
                            </div>
                            <p className="text-[16px] leading-6 text-[#b9cacb] mt-4">Security profile is exceptionally strong. 2FA is active and hardware key verified.</p>
                        </div>
                    </div>

                    {/* Panel 3: Whitelisted Wallet address arrays */}
                    <div className={`md:col-span-5 backdrop-blur-[20px] bg-white/[0.05] border border-white/10 rounded-3xl p-8 text-left ${cardHoverStyles}`}>
                        <div className="flex items-center gap-3 mb-6 w-full">
                            <span className="material-symbols-outlined text-[#ebb2ff]">account_balance</span>
                            <h2 className="text-[24px] leading-8 font-semibold text-[#e1e2eb] font-['Sora']">Wallet Whitelist</h2>
                        </div>

                        <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-feed-scroll">
                            {whitelistAddresses.map((item, i) => (
                                <div key={i} className="p-3 backdrop-blur-[20px] bg-white/[0.03] border border-white/5 rounded-xl flex items-center justify-between w-full box-border">
                                    <div className="flex items-center gap-3 overflow-hidden min-w-0">
                                        <div className={`w-8 h-8 rounded flex items-center justify-center shrink-0 ${item.accent}`}>
                                            <span className="material-symbols-outlined text-sm">{item.type}</span>
                                        </div>
                                        <span className="font-['JetBrains_Mono'] text-xs leading-5 tracking-[0.05em] text-[#e1e2eb] truncate font-medium">{item.address}</span>
                                    </div>
                                    <span className={`text-[10px] font-['JetBrains_Mono'] px-2 py-0.5 border rounded shrink-0 ${item.status === 'ACTIVE' ? 'text-[#00dbe9] border-[#00dbe9]/30' : 'text-[#b9cacb] border-white/10'}`}>
                                        {item.status}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <button className="w-full mt-6 py-3 border border-dashed border-white/20 rounded-xl font-['JetBrains_Mono'] text-xs font-bold text-[#b9cacb] hover:bg-white/5 hover:border-[#00dbe9]/50 transition-all flex items-center justify-center gap-2">
                            <span className="material-symbols-outlined text-sm">add</span>
                            <span>Add New Address</span>
                        </button>
                    </div>

                    {/* Panel 4: Live security audit log ledgers */}
                    <div className={`md:col-span-7 backdrop-blur-[20px] bg-white/[0.05] border border-white/10 rounded-3xl p-8 relative overflow-hidden text-left ${cardHoverStyles}`}>
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#00f0ff]/10 rounded-full blur-3xl pointer-events-none"></div>
                        <div className="flex items-center gap-3 mb-6 w-full">
                            <span className="material-symbols-outlined text-[#00dbe9]">query_stats</span>
                            <h2 className="text-[24px] leading-8 font-semibold text-[#e1e2eb] font-['Sora']">Security Log</h2>
                        </div>

                        <div className="space-y-0.5 font-['JetBrains_Mono'] text-[13px] w-full">
                            <div className="grid grid-cols-12 py-3 border-b border-white/5 text-[#b9cacb] uppercase tracking-tighter">
                                <div className="col-span-3">Timestamp</div>
                                <div className="col-span-6">Activity Type</div>
                                <div className="col-span-3 text-right">Impact</div>
                            </div>
                            {securityLogs.map((log, i) => (
                                <div key={i} className="grid grid-cols-12 py-3 border-b border-white/5 hover:bg-white/5 px-2 -mx-2 transition-colors items-center">
                                    <div className="col-span-3 text-[#e1e2eb] opacity-60">{log.date}</div>
                                    <div className="col-span-6 flex items-center gap-2 truncate text-[#e1e2eb]">
                                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${log.isPositive ? 'bg-[#00dbe9]' : 'bg-[#ffb1c3]'}`}></span>
                                        <span className="truncate">{log.event}</span>
                                    </div>
                                    <div className={`col-span-3 text-right ${log.isPositive ? 'text-[#00dbe9]' : 'text-[#ffb1c3]'}`}>
                                        {log.impact}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className="mt-4 font-['JetBrains_Mono'] text-[11px] text-[#00dbe9] hover:underline flex items-center gap-1">
                            <span>Download Full Security Audit</span>
                            <span className="material-symbols-outlined text-xs">download</span>
                        </button>
                    </div>

                </div>

            </main>
        </div>
    );
}
