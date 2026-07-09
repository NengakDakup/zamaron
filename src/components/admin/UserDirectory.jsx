import { useState } from 'react';
import AdminHeader from './AdminHeader';

export default function UserDirectory() {

    const [filter, setFilter] = useState('all');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    // Dynamic Glass topbar state tracker
    const [isScrolled, setIsScrolled] = useState(false);

    const [users] = useState([
        { id: 'ZM-9021', name: 'Alex Chen', email: 'chen.a@zamaron.io', tier: 'Omniscient', tierClass: 'bg-[#b600f8]/10 border-[#b600f8]/30 text-[#ebb2ff]', dotColor: 'bg-[#b600f8]', address: '0x71C...3a5B', fullAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F', status: 'Verified', statusColor: 'bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]', textColor: 'text-green-400', active: '2 mins ago', geo: 'Dublin, IE', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCW0VIog057yukU3pbBK_he05sPlzUyI6nG7xjFCA0Jt0KijbZfOPwAJtN-DSf1vug6q89j1XjtdYaqkoWlbHk4vlTXyXIKHgnzZSVhJ9JSJZI6ED4EaTTt_fWpoGZbAptLmNggaoRDHhPwjGUVGXRK8ifByiksFDvNVnhQcnKCxNViEQGSKSwSzE6zIDYcHUvMuHSIkPpO-gqzsPXP9A6zHeVdZA1f9h2WtLg1gDeczVGMGNfJg1lKNqUvuzNkf2xcMt4BG6zPOpIO' },
        { id: 'ZM-1144', name: 'Sarah J. Miller', email: 'miller.s@zamaron.io', tier: 'Elite', tierClass: 'bg-[#00f0ff]/10 border-[#00f0ff]/30 text-[#00dbe9]', dotColor: 'bg-[#00f0ff]', address: '0x4a2...9dE4', fullAddress: '0x4a24b13F70476483120C2807e44923f03b5A7606', status: 'Active', statusColor: 'bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]', textColor: 'text-green-400', active: '14 mins ago', geo: 'Austin, US', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZd3xm_gpy0RyGsPtM2I9DgjlSuvJ4EHZCurSn413pB15L0a8iZR2i0TUOGDRRHq3q_WXECbnZt2NmvT2eFz8LzjYNuBjGyAXNh-ciVBuWgejlF8earYl_1b8uSbsn4uXSNSyYwEgGDvGO6QPqgxdO0yvzB9qeiA7eqiSCaBtDclZO-364gxRwnHui5Ldzsr9vZcdI8HG6YsMmlgUQn4-Q57DogPBz1d-T252e-o8P-NE1ZvzHrmhRE2MhWrDQ8NQTRGtEx7xVtegK' },
        { id: 'ZM-4420', name: 'Klaus Von Berg', email: 'berg.k@zamaron.io', tier: 'Initiate', tierClass: 'bg-white/5 border-white/10 text-[#b9cacb]', dotColor: 'bg-white/40', address: '0x22b...Fa12', fullAddress: '0x22b22290DD307831d408e20339f833213c200287', status: 'Suspended', statusColor: 'bg-[#ffb4ab] shadow-[0_0_8px_rgba(255,180,171,0.6)]', textColor: 'text-[#ffb4ab]', active: '2 days ago', geo: 'Berlin, DE', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxwPhVoW9kKOwgehN0kxz54roOPgdzZsO3hRi8U5HJg9RFpIuak7xbilrCMaX5xIuDI1bE9ZLQMJnpVeunVYWhoNDOUbhB6NCxHjcAEUNpIxzGSmRMcSFuSmxX_LzGQANiPqNS0met7z-yCtx-jXkz3Tj0F_-yrGk-4EDBNpaH5dRAQQbssmpLm_yaqSFm06PZp2aJPbj19Pj4AKBYTXUT-IyAfB6G7fy7inE7f2cRjHF5W66EuE7dwzGKwFdt8ASnF3Uu6JP3YSPP' },
        { id: 'ZM-0001', name: 'Marcus Aurelius', email: 'aurelius.m@zamaron.io', tier: 'Omniscient', tierClass: 'bg-[#b600f8]/10 border-[#b600f8]/30 text-[#ebb2ff]', dotColor: 'bg-[#b600f8]', address: '0x001...22A8', fullAddress: '0x00122290DD307831d408e20339f833213c200287', status: 'Verified', statusColor: 'bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]', textColor: 'text-green-400', active: 'Online', geo: 'Rome, IT', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqvkHR_ysdn3kK-K-yMORfDef54A4maH4yaZDbWS8Bn3NmDfEyScLz0romQxpjGtsM7ui2cYPg9kF4sNz9y67mRnJd0GQjiRXvgWalgOFtFV75m6qjmVPJIuMCPdGyCJufjBBsgfh8KrEr76CPQLdS_gk5RmN-LZvCTjvO2Bxzbrwd1LZhVbAwgezEbQWxW4jMiPSOUEX-mzC1WoodWrCeN81NdoqVYX79v1RTGziuAWjNoHYzJpEXoEkHkSuBcROxsBFePgHI95rV' }
    ]);

    const handleMouseMove = (e) => {
        setMousePos({ x: e.clientX, y: e.clientY });
    };

    const openAuditModal = (user, e) => {
        if (e.target.closest('button')) return;
        setSelectedUser(user);
        setIsModalOpen(true);
    };

    const filteredUsers = users.filter(user => filter === 'all' || user.tier.toLowerCase() === filter);

    // Monitor scrolling activity inside the relative content workspace block
    const handleScroll = (e) => {
        if (e.target.scrollTop > 10) {
            setIsScrolled(true);
        } else {
            setIsScrolled(false);
        }
    };

    return (
        <div onMouseMove={handleMouseMove} className="flex-1 flex flex-col h-full min-w-0 relative z-10 overflow-hidden text-left select-none">

            {/* ATMOSPHERIC CURSOR SPOTLIGHT BACKGROUND */}
            <div
                className="absolute inset-0 pointer-events-none z-0 transition-opacity duration-300"
                style={{
                    backgroundImage: `radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 219, 233, 0.06) 0%, transparent 40%)`
                }}
            />

            {/* DYNAMIC TOP BAR HEADER WITH SCROLL INTERSECTION LAYER */}
            <AdminHeader isScrolled={isScrolled} searchPlaceholder="Search accounts, addresses..." />

            {/* CONTAINER WORK BLOCK FIELD VIEWPORT */}
            <div
                onScroll={handleScroll}
                className="flex-1 overflow-y-auto p-12 pt-32 space-y-8 box-border h-full custom-scrollbar"
            >

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-4 w-full">
                    <div>
                        <h2 className="text-[48px] font-bold tracking-tight text-white font-['Sora'] leading-tight mb-2">User Directory</h2>
                        <p className="text-[18px] text-[#b9cacb] max-w-2xl leading-relaxed">Manage and audit the digital identities across the Zamaron ecosystem. High-fidelity control over account tiers and security clearance.</p>
                    </div>
                    <div className="flex gap-3 shrink-0">
                        <div className="backdrop-blur-[20px] bg-white/[0.05] border border-white/10 px-5 py-2.5 rounded-xl flex items-center gap-4">
                            <span className="text-xs font-['JetBrains_Mono'] text-[#b9cacb] uppercase tracking-widest font-semibold">Active nodes</span>
                            <span className="text-[24px] font-bold text-[#00dbe9] font-['Sora'] leading-none shadow-[0_0_10px_rgba(0,219,233,0.3)]">4,821</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 w-full">
                    {[
                        { id: 'all', label: 'All Users', dot: null },
                        { id: 'initiate', label: 'Initiate', dot: 'bg-[#849495] shadow-[0_0_8px_rgba(132,148,149,0.8)]' },
                        { id: 'elite', label: 'Elite', dot: 'bg-[#00f0ff] shadow-[0_0_8px_rgba(0,240,255,0.8)]' },
                        { id: 'omniscient', label: 'Omniscient', dot: 'bg-[#b600f8] shadow-[0_0_8px_rgba(182,0,248,0.8)]' }
                    ].map((btn) => {
                        const isSelected = filter === btn.id;
                        return (
                            <button
                                key={btn.id}
                                onClick={() => setFilter(btn.id)}
                                className={`px-6 py-2 rounded-full font-semibold text-sm transition-all flex items-center gap-2 ${isSelected
                                    ? 'bg-[#00dbe9] text-[#00363a] shadow-[0_0_15px_rgba(0,219,233,0.4)] font-bold'
                                    : 'backdrop-blur-[20px] bg-white/[0.05] border border-white/10 text-[#b9cacb] hover:text-white hover:border-[#00dbe9]/50'
                                    }`}
                            >
                                {btn.dot && <span className={`w-2 h-2 rounded-full ${btn.dot}`}></span>}
                                <span>{btn.label}</span>
                            </button>
                        );
                    })}

                    <div className="ml-auto flex gap-2 shrink-0 text-[#b9cacb]">
                        <button className="backdrop-blur-[20px] bg-white/[0.05] border border-white/10 p-2 rounded-lg hover:text-[#00dbe9] transition-all"><span className="material-symbols-outlined">filter_list</span></button>
                        <button className="backdrop-blur-[20px] bg-white/[0.05] border border-white/10 p-2 rounded-lg hover:text-[#00dbe9] transition-all"><span className="material-symbols-outlined">file_download</span></button>
                    </div>
                </div>

                {/* MAIN DATA SHEET - MAX HEIGHT SET PERFECTLY FOR INTERACTIVE SCROLLING */}
                <div className="backdrop-blur-[20px] bg-white/[0.05] border border-white/5 rounded-3xl overflow-hidden w-full flex flex-col max-h-[540px]">
                    <div className="overflow-x-auto w-full">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-white/5 font-['JetBrains_Mono'] text-xs uppercase tracking-[0.2em] text-[#b9cacb]/60 font-bold">
                                    <th className="px-8 py-6 font-semibold">User Entity</th>
                                    <th className="px-6 py-6 font-semibold">Rank Tier</th>
                                    <th className="px-6 py-6 font-semibold">Wallet Address</th>
                                    <th className="px-6 py-6 font-semibold">Status</th>
                                    <th className="px-6 py-6 font-semibold">Last Active</th>
                                    <th className="px-8 py-6 font-semibold text-right">Operational Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {filteredUsers.map((user) => (
                                    <tr
                                        key={user.id}
                                        onClick={(e) => openAuditModal(user, e)}
                                        className="group hover:bg-white/[0.02] transition-colors cursor-pointer"
                                    >
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-4">
                                                <div className="relative shrink-0">
                                                    <img alt="User Avatar" className="w-12 h-12 rounded-xl border border-white/10 group-hover:border-[#00dbe9]/40 transition-all object-cover" src={user.img} />
                                                    <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#00dbe9] border-2 border-[#10131a]"></div>
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-base text-[#dbfcff] font-['Sora']">{user.name}</p>
                                                    <p className="text-xs text-[#b9cacb]/60 font-['JetBrains_Mono'] mt-0.5">ID: {user.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-['JetBrains_Mono'] font-bold ${user.tierClass}`}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${user.dotColor}`}></span>
                                                {user.tier}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-xs text-[#b9cacb]/60">
                                                <span className="bg-white/5 px-2 py-1 rounded tracking-tight">{user.address}</span>
                                                <button onClick={() => navigator.clipboard.writeText(user.fullAddress)} className="hover:text-[#00dbe9] transition-colors" title="Copy Address">
                                                    <span className="material-symbols-outlined text-sm">content_copy</span>
                                                </button>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-2">
                                                <span className={`w-2 h-2 rounded-full ${user.statusColor}`}></span>
                                                <span className={`text-sm font-medium ${user.textColor}`}>{user.status}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <p className="text-sm text-[#b9cacb] font-medium">{user.active}</p>
                                            <p className="text-[10px] text-[#b9cacb]/40 font-['JetBrains_Mono'] uppercase tracking-wider mt-0.5">{user.geo}</p>
                                        </td>
                                        <td className="px-8 py-5 text-right">
                                            <div className="flex justify-end gap-2 shrink-0">
                                                <button className="px-4 py-2 rounded-lg bg-[#00dbe9]/10 border border-[#00dbe9]/30 text-[#00dbe9] text-xs font-bold hover:bg-[#00dbe9] hover:text-[#00363a] transition-all">Manage</button>
                                                <button className="p-2 rounded-lg border border-white/10 text-[#b9cacb] hover:text-white hover:bg-white/5 transition-all">
                                                    <span className="material-symbols-outlined text-sm">analytics</span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination Panel */}
                    <div className="px-8 py-6 bg-white/[0.02] border-t border-white/5 flex items-center justify-between font-['JetBrains_Mono'] text-xs text-[#b9cacb]/60 font-semibold shrink-0">
                        <p>Showing 1 to {filteredUsers.length} of 4,821 results</p>
                        <div className="flex gap-2">
                            <button className="backdrop-blur-[20px] bg-white/[0.05] border border-white/10 w-10 h-10 rounded-lg flex items-center justify-center hover:text-[#00dbe9] transition-all"><span className="material-symbols-outlined">chevron_left</span></button>
                            <button className="bg-[#00dbe9]/20 text-[#00dbe9] border border-[#00dbe9]/40 w-10 h-10 rounded-lg flex items-center justify-center font-bold">1</button>
                            <button className="backdrop-blur-[20px] bg-white/[0.05] border border-white/10 w-10 h-10 rounded-lg flex items-center justify-center hover:text-[#00dbe9] transition-all">2</button>
                            <button className="backdrop-blur-[20px] bg-white/[0.05] border border-white/10 w-10 h-10 rounded-lg flex items-center justify-center hover:text-[#00dbe9] transition-all">3</button>
                            <button className="backdrop-blur-[20px] bg-white/[0.05] border border-white/10 w-10 h-10 rounded-lg flex items-center justify-center hover:text-[#00dbe9] transition-all"><span className="material-symbols-outlined">chevron_right</span></button>
                        </div>
                    </div>
                </div>

                {/* LOWER BENTO CARDS LAYER */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full pt-2">
                    {[
                        { label: 'Onboarding Velocity', value: '242', unit: 'users/week', rate: '+12.4%', icon: 'query_stats', accent: 'bg-[#00f0ff]/10 text-[#00dbe9] border-[#00f0ff]/20', metricColor: 'text-[#00dbe9]' },
                        { label: 'Audit Compliance', value: 'Secure', unit: '', rate: '99.8%', icon: 'security_update_good', accent: 'bg-[#b600f8]/10 text-[#ebb2ff] border-[#b600f8]/20', metricColor: 'text-[#ebb2ff]' },
                        { label: 'Risk Mitigations', value: '0', unit: 'active threats', rate: 'High Priority', icon: 'emergency_share', accent: 'bg-red-500/10 text-[#ffb4ab] border-red-500/20', metricColor: 'text-[#ffb4ab]' }
                    ].map((stat, idx) => (
                        <div
                            key={idx}
                            className="backdrop-blur-[20px] bg-white/[0.05] border border-white/10 p-6 rounded-3xl flex flex-col justify-between min-h-[160px] transition-all duration-300 hover:bg-white/[0.08] hover:border-[#00f0ff]/40 hover:translate-y-[-2px] hover:shadow-[0_10px_30px_-10px_rgba(0,219,233,0.2)] group"
                        >
                            <div className="flex justify-between items-start w-full">
                                <span className={`p-3 rounded-2xl border flex items-center justify-center text-xl shrink-0 ${stat.accent}`}>
                                    <span className="material-symbols-outlined">{stat.icon}</span>
                                </span>
                                <span className={`${stat.metricColor} text-xs font-['JetBrains_Mono'] font-bold`}>{stat.rate}</span>
                            </div>
                            <div className="mt-4 text-left">
                                <h3 className="text-[#b9cacb]/50 text-xs font-['JetBrains_Mono'] font-bold uppercase tracking-widest mb-1">{stat.label}</h3>
                                <p className="text-[32px] font-semibold tracking-tight text-[#dbfcff] font-['Sora'] leading-none">
                                    {stat.value} {stat.unit && <span className="text-xs text-[#b9cacb]/60 font-['Geist'] font-normal ml-1">{stat.unit}</span>}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>

            {/* AUDIT MODAL SHEET */}
            {
                isModalOpen && selectedUser && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 transition-all duration-300">
                        <div className="absolute inset-0 bg-[#10131a]/80 backdrop-blur-md" onClick={() => setIsModalOpen(false)}></div>
                        <div className="backdrop-blur-[40px] bg-white/[0.08] border border-[#00f0ff]/30 max-w-md w-full rounded-3xl p-8 relative z-10 shadow-[0_0_50px_rgba(0,219,233,0.15)] text-left">
                            <h3 className="text-[24px] font-semibold tracking-tight text-[#dbfcff] font-['Sora'] mb-2">Deep Audit Initialized</h3>
                            <p className="text-sm text-[#b9cacb] leading-relaxed mb-6 font-normal">
                                Accessing blockchain transaction history and neural connectivity patterns for <span className="text-[#00dbe9] font-semibold">{selectedUser.name} ({selectedUser.id})</span>.
                            </p>
                            <div className="space-y-3 mb-8 w-full">
                                <div className="flex justify-between items-center text-xs font-['JetBrains_Mono'] font-bold text-[#b9cacb]">
                                    <span className="opacity-60">Scanning nodes...</span>
                                    <span className="text-[#00dbe9]">68%</span>
                                </div>
                                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-[#00dbe9] w-2/3 shadow-[0_0_10px_rgba(0,219,233,1)]"></div>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="w-full bg-[#00dbe9] text-[#00363a] py-4 rounded-xl font-bold font-['Sora'] text-sm uppercase tracking-widest hover:brightness-110 active:scale-[0.99] transition-all shadow-[0_0_20px_rgba(0,219,233,0.3)]"
                            >
                                Abort Process
                            </button>
                        </div>
                    </div>
                )
            }

        </div >
    );
}