import { Link } from 'react-router-dom';

const UserManagement = ({ embedded = false }) => {
    const navItems = [
        { name: 'Dashboard', icon: 'dashboard', to: '/dashboard' },
        { name: 'Threat Map', icon: 'security', to: '/scan' },
        { name: 'Ledger', icon: 'account_balance_wallet', to: '/billing' },
        { name: 'Vault', icon: 'lock', to: '/account-registry' },
        { name: 'Settings', icon: 'settings', to: '/profile' }
    ];

    return (
        <div className={`text-[#e1e2eb] font-['Geist'] text-[16px] leading-[24px] flex overflow-x-hidden selection:bg-[#00f0ff]/30 selection:text-[#00f0ff] antialiased ${embedded ? 'w-full flex-col' : 'bg-[#10131a] min-h-screen'}`}>

            {/* SideNavBar */}
            {!embedded && <aside className="fixed left-0 top-0 h-full w-64 bg-white/5 backdrop-blur-[40px] border-r border-white/10 shadow-2xl flex flex-col py-[8px] z-50">
                <div className="px-6 mb-8 mt-4">
                    <h1 className="font-['Sora'] text-[24px] leading-[32px] text-[#dbfcff] font-bold tracking-tighter">Zamaron OS</h1>
                    <p className="font-['JetBrains_Mono'] text-[10px] uppercase text-[#00dbe9]/60 tracking-widest">Verified Protocol</p>
                </div>
                <nav className="flex-1 space-y-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.to}
                            className={`flex items-center px-4 py-3 transition-all ${item.name === 'Ledger'
                                ? 'bg-[#00f0ff]/20 text-[#dbfcff] border-l-4 border-[#00f0ff] translate-x-1'
                                : 'text-[#b9cacb]/70 hover:bg-white/10 hover:text-white'
                                }`}
                        >
                            <span className="material-symbols-outlined mr-3" style={{ fontSize: '24px' }}>{item.icon}</span>
                            <span className="font-['JetBrains_Mono'] text-[14px] leading-[20px] tracking-[0.05em] font-medium">{item.name}</span>
                        </Link>
                    ))}
                </nav>
                <div className="px-4 mb-4">
                    <button className="w-full glass-panel py-3 rounded-lg text-[#dbfcff] font-['JetBrains_Mono'] text-[14px] font-medium tracking-[0.05em] hover:brightness-125 transition-all flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>bolt</span>
                        System Scan
                    </button>
                </div>
                <div className="mt-auto border-t border-white/10 pt-4 mb-4">
                    <Link className="flex items-center text-[#b9cacb]/70 px-4 py-2 hover:text-white transition-all" to="/support">
                        <span className="material-symbols-outlined mr-3" style={{ fontSize: '24px' }}>help</span>
                        <span className="font-['JetBrains_Mono'] text-[14px] font-medium tracking-[0.05em]">Help</span>
                    </Link>
                    <Link className="flex items-center text-[#b9cacb]/70 px-4 py-2 hover:text-white transition-all" to="/login">
                        <span className="material-symbols-outlined mr-3" style={{ fontSize: '24px' }}>logout</span>
                        <span className="font-['JetBrains_Mono'] text-[14px] font-medium tracking-[0.05em]">Logout</span>
                    </Link>
                </div>
            </aside>}

            {/* Main Content Canvas */}
            <main className={`flex-1 flex flex-col relative overflow-hidden ${!embedded ? 'ml-64 w-[calc(100%-16rem)] min-h-screen' : 'w-full'}`}>

                {/* Neural Network Background Particles (Visual Effect) */}
                <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#dbfcff]/20 rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#ebb2ff]/10 rounded-full blur-[100px]"></div>
                </div>

                {/* TopNavBar */}
                {!embedded && <header className="sticky top-0 w-full bg-white/5 backdrop-blur-[20px] border-b border-white/10 z-40 px-[48px] py-4 flex justify-between items-center max-w-[1280px] mx-auto">
                    <div className="flex items-center gap-8">
                        <span className="font-['Sora'] text-[32px] leading-[40px] font-bold text-[#dbfcff] tracking-tighter">Account Registry</span>
                        <div className="hidden md:flex gap-6">
                            <a className="font-['JetBrains_Mono'] text-[14px] font-medium tracking-[0.05em] text-[#b9cacb] hover:text-[#dbfcff] transition-all" href="#">Explorer</a>
                            <a className="font-['JetBrains_Mono'] text-[14px] font-medium tracking-[0.05em] text-[#b9cacb] hover:text-[#dbfcff] transition-all" href="#">Analytics</a>
                            <a className="font-['JetBrains_Mono'] text-[14px] font-medium tracking-[0.05em] text-[#dbfcff] font-bold border-b-2 border-[#00f0ff] pb-1" href="#">Security</a>
                            <a className="font-['JetBrains_Mono'] text-[14px] font-medium tracking-[0.05em] text-[#b9cacb] hover:text-[#dbfcff] transition-all" href="#">Nodes</a>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#849495] text-sm" style={{ fontSize: '20px' }}>search</span>
                            <input
                                className="bg-[#0b0e14]/50 border border-white/10 rounded-full pl-10 pr-4 py-2 text-[14px] font-['JetBrains_Mono'] text-[#e1e2eb] focus:outline-none focus:border-[#dbfcff]/50 focus:bg-[#0b0e14]/80 transition-all w-64 placeholder-[#849495]"
                                placeholder="Global node search..."
                                type="text"
                            />
                        </div>
                        <button className="bg-[#00f0ff] text-[#006970] font-['JetBrains_Mono'] text-[14px] font-medium tracking-[0.05em] px-6 py-2 rounded-full hover:brightness-110 active:scale-95 transition-all shadow-[0_4px_15px_rgba(219,252,255,0.2)]">
                            Connect Wallet
                        </button>
                        <img
                            alt="User Profile Avatar"
                            className="w-10 h-10 rounded-full border border-[#dbfcff]/30 p-0.5 object-cover bg-black"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbRxZPxYIFv2lGipRj72iezLP3Rso6gRV2MqQEEbUzI9zjrlsVjdhJIcrCcv2mKFkmnhH5O-RFdwySW4zndcMb9AYffbANB2dbe_rfb73U-eUEoc1wK4SUfGyhXvPEX0YMYEHxFY8-v-M_RtzwrFWAJjbXoYz_gxDDlWI5IWGx-9-Gm-44Ow2J0abFrmZuPP7-0z8xeorwyGb9Bl77zFCv8SWKQltPKkhR1qhMIRB8Hl9fLMr6cQYs1VwFznyboKZXDD41ydPDWgh8"
                        />
                    </div>
                </header>}

                {/* Command Dashboard Grid */}
                <div className={`flex-1 space-y-[24px] z-10 max-w-[1280px] mx-auto w-full ${embedded ? 'p-4 md:p-8' : 'p-[48px]'}`}>

                    {/* Filter Bar & Bulk Actions */}
                    <div className="flex flex-col md:flex-row gap-[24px] justify-between items-end">

                        {/* FIXED: Explicitly set w-48 and h-10 for all three dropdown/button elements 
              so they are identically sized.
            */}
                        <div className="flex flex-wrap gap-4 items-center">

                            <div className="flex flex-col gap-2">
                                <label className="font-['JetBrains_Mono'] text-[10px] uppercase text-[#849495]">Guardian Rank</label>
                                <select className="bg-[#191c22] border border-white/10 rounded-lg px-4 h-10 w-48 text-[14px] font-['JetBrains_Mono'] focus:ring-1 focus:ring-[#dbfcff] text-[#e1e2eb] outline-none">
                                    <option>All Levels</option>
                                    <option>Archon</option>
                                    <option>Sentinel</option>
                                    <option>Novice</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="font-['JetBrains_Mono'] text-[10px] uppercase text-[#849495]">Risk Status</label>
                                <select className="bg-[#191c22] border border-white/10 rounded-lg px-4 h-10 w-48 text-[14px] font-['JetBrains_Mono'] focus:ring-1 focus:ring-[#dbfcff] text-[#e1e2eb] outline-none">
                                    <option>All Status</option>
                                    <option>Active</option>
                                    <option>Suspended</option>
                                    <option>Under Review</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="font-['JetBrains_Mono'] text-[10px] uppercase text-[#849495]">Date Range</label>
                                <button className="bg-[#191c22] border border-white/10 rounded-lg px-4 h-10 w-48 text-[14px] font-['JetBrains_Mono'] text-[#e1e2eb] flex items-center gap-2 hover:bg-white/5 transition-colors">
                                    <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>calendar_today</span>
                                    Last 30 Cycles
                                </button>
                            </div>

                        </div>

                        <div className="flex gap-3">
                            <button className="flex items-center gap-2 px-4 py-2 rounded-lg glass-panel text-[#e1e2eb] font-['JetBrains_Mono'] text-[14px] hover:bg-white/10 transition-all border-white/20">
                                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>mail</span>
                                Bulk Message
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2 rounded-lg glass-panel text-[#ffb4ab] font-['JetBrains_Mono'] text-[14px] hover:bg-[#ffb4ab]/10 transition-all border-[#ffb4ab]/30">
                                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>block</span>
                                Suspend
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#363940]/50 border border-white/10 text-[#e1e2eb] font-['JetBrains_Mono'] text-[14px] hover:bg-[#363940] transition-all">
                                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>download</span>
                                Export .CSV
                            </button>
                        </div>
                    </div>

                    {/* Registry Table Panel */}
                    <div className="glass-panel rounded-xl overflow-hidden shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] refraction-border">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse min-w-[900px]">
                                <thead>
                                    <tr className="bg-white/5 border-b border-white/10">
                                        <th className="p-4 w-12 text-center">
                                            <input className="rounded border-white/20 bg-transparent text-[#00f0ff] focus:ring-[#00f0ff]" type="checkbox" />
                                        </th>
                                        <th className="p-4 font-['JetBrains_Mono'] text-[12px] uppercase text-[#849495] tracking-widest">User ID / Alias</th>
                                        <th className="p-4 font-['JetBrains_Mono'] text-[12px] uppercase text-[#849495] tracking-widest">Guardian Level</th>
                                        <th className="p-4 font-['JetBrains_Mono'] text-[12px] uppercase text-[#849495] tracking-widest">Wallet Address</th>
                                        <th className="p-4 font-['JetBrains_Mono'] text-[12px] uppercase text-[#849495] tracking-widest">Last Active</th>
                                        <th className="p-4 font-['JetBrains_Mono'] text-[12px] uppercase text-[#849495] tracking-widest text-center">Status</th>
                                        <th className="p-4 font-['JetBrains_Mono'] text-[12px] uppercase text-[#849495] tracking-widest text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5 font-['JetBrains_Mono']">

                                    {/* Row 1 */}
                                    <tr className="hover:bg-white/5 transition-colors group">
                                        <td className="p-4 text-center">
                                            <input className="rounded border-white/20 bg-transparent text-[#00f0ff] focus:ring-[#00f0ff]" type="checkbox" />
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-[#dbfcff]/20 flex items-center justify-center border border-[#dbfcff]/40 text-[#dbfcff] text-[12px] font-bold">Z1</div>
                                                <div>
                                                    <div className="text-[#e1e2eb] font-bold">ZMR-9923</div>
                                                    <div className="text-[10px] text-[#849495]">Cipher_Wraith</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className="bg-[#dbfcff]/10 text-[#00dbe9] text-[10px] px-2 py-0.5 rounded border border-[#dbfcff]/30 uppercase font-bold">Archon Prime</span>
                                        </td>
                                        <td className="p-4">
                                            <code className="text-[12px] text-[#849495] group-hover:text-[#dbfcff] transition-colors">0x71C...39B2</code>
                                        </td>
                                        <td className="p-4">
                                            <div className="text-[12px] text-[#e1e2eb]">2m 14s ago</div>
                                            <div className="text-[10px] text-[#849495]">Mainnet-Alpha</div>
                                        </td>
                                        <td className="p-4 text-center">
                                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#dbfcff]/10 border border-[#dbfcff]/20 text-[#dbfcff] text-[10px] font-bold uppercase scam-chip-glow-green">
                                                <span className="w-1.5 h-1.5 bg-[#dbfcff] rounded-full animate-pulse"></span>
                                                Active
                                            </div>
                                        </td>
                                        <td className="p-4 text-right">
                                            <button className="text-[#849495] hover:text-[#dbfcff] transition-all p-1">
                                                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>more_vert</span>
                                            </button>
                                        </td>
                                    </tr>

                                    {/* Row 2 */}
                                    <tr className="hover:bg-white/5 transition-colors group">
                                        <td className="p-4 text-center">
                                            <input className="rounded border-white/20 bg-transparent text-[#00f0ff] focus:ring-[#00f0ff]" type="checkbox" />
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-[#363940] flex items-center justify-center border border-white/10 text-[#849495] text-[12px] font-bold">Z2</div>
                                                <div>
                                                    <div className="text-[#e1e2eb] font-bold">ZMR-4105</div>
                                                    <div className="text-[10px] text-[#849495]">Neon_Scribe</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className="bg-[#363940] text-[#849495] text-[10px] px-2 py-0.5 rounded border border-white/10 uppercase font-bold">Sentinel</span>
                                        </td>
                                        <td className="p-4">
                                            <code className="text-[12px] text-[#849495] group-hover:text-[#dbfcff] transition-colors">0x3A2...9E01</code>
                                        </td>
                                        <td className="p-4">
                                            <div className="text-[12px] text-[#e1e2eb]">1h 45m ago</div>
                                            <div className="text-[10px] text-[#849495]">Node-7 Cluster</div>
                                        </td>
                                        <td className="p-4 text-center">
                                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#dbfcff]/10 border border-[#dbfcff]/20 text-[#dbfcff] text-[10px] font-bold uppercase">
                                                <span className="w-1.5 h-1.5 bg-[#dbfcff] rounded-full"></span>
                                                Active
                                            </div>
                                        </td>
                                        <td className="p-4 text-right">
                                            <button className="text-[#849495] hover:text-[#dbfcff] transition-all p-1">
                                                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>more_vert</span>
                                            </button>
                                        </td>
                                    </tr>

                                    {/* Row 3 - Suspended */}
                                    <tr className="hover:bg-[#ffb4ab]/10 transition-colors group bg-[#ffb4ab]/5">
                                        <td className="p-4 text-center">
                                            <input className="rounded border-white/20 bg-transparent text-[#00f0ff] focus:ring-[#00f0ff]" type="checkbox" />
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-3 opacity-60">
                                                <div className="w-8 h-8 rounded-full bg-[#ffb4ab]/20 flex items-center justify-center border border-[#ffb4ab]/40 text-[#ffb4ab] text-[12px] font-bold">Z3</div>
                                                <div>
                                                    <div className="text-[#e1e2eb] font-bold line-through">ZMR-1102</div>
                                                    <div className="text-[10px] text-[#ffb4ab]">Suspected_Leak</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4 opacity-60">
                                            <span className="bg-[#93000a] text-[#ffdad6] text-[10px] px-2 py-0.5 rounded border border-[#ffb4ab]/30 uppercase font-bold">Blacklisted</span>
                                        </td>
                                        <td className="p-4 opacity-60">
                                            <code className="text-[12px] text-[#849495]">0x88D...001F</code>
                                        </td>
                                        <td className="p-4 opacity-60">
                                            <div className="text-[12px] text-[#e1e2eb]">14d ago</div>
                                            <div className="text-[10px] text-[#849495]">Auto-Locked</div>
                                        </td>
                                        <td className="p-4 text-center">
                                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#93000a]/50 border border-[#ffb4ab]/20 text-[#ffb4ab] text-[10px] font-bold uppercase scam-chip-glow-red">
                                                <span className="w-1.5 h-1.5 bg-[#ffb4ab] rounded-full"></span>
                                                Suspended
                                            </div>
                                        </td>
                                        <td className="p-4 text-right">
                                            <button className="text-[#849495] hover:text-[#ffb4ab] transition-all p-1" title="Restore">
                                                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>settings_backup_restore</span>
                                            </button>
                                        </td>
                                    </tr>

                                    {/* Row 4 */}
                                    <tr className="hover:bg-white/5 transition-colors group">
                                        <td className="p-4 text-center">
                                            <input className="rounded border-white/20 bg-transparent text-[#00f0ff] focus:ring-[#00f0ff]" type="checkbox" />
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-[#363940] flex items-center justify-center border border-white/10 text-[#849495] text-[12px] font-bold">Z4</div>
                                                <div>
                                                    <div className="text-[#e1e2eb] font-bold">ZMR-5520</div>
                                                    <div className="text-[10px] text-[#849495]">Proxy_Lancer</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className="bg-[#363940] text-[#849495] text-[10px] px-2 py-0.5 rounded border border-white/10 uppercase font-bold">Sentinel</span>
                                        </td>
                                        <td className="p-4">
                                            <code className="text-[12px] text-[#849495] group-hover:text-[#dbfcff] transition-colors">0xC11...44A3</code>
                                        </td>
                                        <td className="p-4">
                                            <div className="text-[12px] text-[#e1e2eb]">Just Now</div>
                                            <div className="text-[10px] text-[#849495]">Validator-9</div>
                                        </td>
                                        <td className="p-4 text-center">
                                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#dbfcff]/10 border border-[#dbfcff]/20 text-[#dbfcff] text-[10px] font-bold uppercase">
                                                <span className="w-1.5 h-1.5 bg-[#dbfcff] rounded-full animate-pulse"></span>
                                                Active
                                            </div>
                                        </td>
                                        <td className="p-4 text-right">
                                            <button className="text-[#849495] hover:text-[#dbfcff] transition-all p-1">
                                                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>more_vert</span>
                                            </button>
                                        </td>
                                    </tr>

                                    {/* Row 5 */}
                                    <tr className="hover:bg-white/5 transition-colors group">
                                        <td className="p-4 text-center">
                                            <input className="rounded border-white/20 bg-transparent text-[#00f0ff] focus:ring-[#00f0ff]" type="checkbox" />
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-[#363940] flex items-center justify-center border border-white/10 text-[#849495] text-[12px] font-bold">Z5</div>
                                                <div>
                                                    <div className="text-[#e1e2eb] font-bold">ZMR-8801</div>
                                                    <div className="text-[10px] text-[#849495]">Ghost_Shell</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className="bg-[#363940] text-[#849495] text-[10px] px-2 py-0.5 rounded border border-white/10 uppercase font-bold">Novice</span>
                                        </td>
                                        <td className="p-4">
                                            <code className="text-[12px] text-[#849495] group-hover:text-[#dbfcff] transition-colors">0x22F...11E8</code>
                                        </td>
                                        <td className="p-4">
                                            <div className="text-[12px] text-[#e1e2eb]">6h ago</div>
                                            <div className="text-[10px] text-[#849495]">Public Node</div>
                                        </td>
                                        <td className="p-4 text-center">
                                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#dbfcff]/10 border border-[#dbfcff]/20 text-[#dbfcff] text-[10px] font-bold uppercase">
                                                <span className="w-1.5 h-1.5 bg-[#dbfcff] rounded-full"></span>
                                                Active
                                            </div>
                                        </td>
                                        <td className="p-4 text-right">
                                            <button className="text-[#849495] hover:text-[#dbfcff] transition-all p-1">
                                                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>more_vert</span>
                                            </button>
                                        </td>
                                    </tr>

                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="bg-white/5 border-t border-white/10 p-4 flex flex-col sm:flex-row gap-4 justify-between items-center">
                            <span className="font-['JetBrains_Mono'] text-[12px] text-[#849495]">Displaying 1-5 of 12,402 Accounts</span>
                            <div className="flex gap-2">
                                <button className="p-2 glass-panel rounded border-white/10 hover:bg-white/10 transition-all flex items-center justify-center">
                                    <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>chevron_left</span>
                                </button>
                                <button className="px-3 py-1 bg-[#dbfcff] text-[#00363a] font-['JetBrains_Mono'] text-[12px] font-bold rounded">1</button>
                                <button className="px-3 py-1 hover:bg-white/10 font-['JetBrains_Mono'] text-[12px] text-[#e1e2eb] rounded transition-all">2</button>
                                <button className="px-3 py-1 hover:bg-white/10 font-['JetBrains_Mono'] text-[12px] text-[#e1e2eb] rounded transition-all">3</button>
                                <span className="px-2 text-[#849495] flex items-center">...</span>
                                <button className="px-3 py-1 hover:bg-white/10 font-['JetBrains_Mono'] text-[12px] text-[#e1e2eb] rounded transition-all">248</button>
                                <button className="p-2 glass-panel rounded border-white/10 hover:bg-white/10 transition-all flex items-center justify-center">
                                    <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>chevron_right</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Global Insights (Sub-Layout) */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
                        <div className="glass-panel p-[24px] rounded-xl flex flex-col justify-between refraction-border">
                            <div className="flex justify-between items-start">
                                <span className="font-['JetBrains_Mono'] text-[10px] uppercase text-[#849495] tracking-widest">Active Guardians</span>
                                <span className="material-symbols-outlined text-[#dbfcff]" style={{ fontSize: '24px' }}>group</span>
                            </div>
                            <div className="mt-4">
                                <div className="font-['Sora'] text-[32px] leading-[40px] font-semibold text-[#e1e2eb]">12,402</div>
                                <div className="font-['JetBrains_Mono'] text-[10px] text-[#dbfcff] mt-1">+12.4% from last cycle</div>
                            </div>
                        </div>

                        <div className="glass-panel p-[24px] rounded-xl flex flex-col justify-between refraction-border">
                            <div className="flex justify-between items-start">
                                <span className="font-['JetBrains_Mono'] text-[10px] uppercase text-[#849495] tracking-widest">System Health</span>
                                <span className="material-symbols-outlined text-[#dbfcff]" style={{ fontSize: '24px' }}>analytics</span>
                            </div>
                            <div className="mt-4">
                                <div className="font-['Sora'] text-[32px] leading-[40px] font-semibold text-[#e1e2eb]">99.98%</div>
                                <div className="font-['JetBrains_Mono'] text-[10px] text-[#dbfcff] mt-1">Status: Optimal</div>
                            </div>
                        </div>

                        <div className="glass-panel p-[24px] rounded-xl flex flex-col justify-between refraction-border">
                            <div className="flex justify-between items-start">
                                <span className="font-['JetBrains_Mono'] text-[10px] uppercase text-[#849495] tracking-widest">Suspended Nodes</span>
                                <span className="material-symbols-outlined text-[#ffb4ab]" style={{ fontSize: '24px' }}>error_outline</span>
                            </div>
                            <div className="mt-4">
                                <div className="font-['Sora'] text-[32px] leading-[40px] font-semibold text-[#e1e2eb]">142</div>
                                <div className="font-['JetBrains_Mono'] text-[10px] text-[#ffb4ab] mt-1">-3.1% since patch</div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Footer */}
                <footer className="mx-auto mt-auto flex w-full max-w-[1280px] flex-col items-center justify-between border-t border-white/5 bg-transparent px-4 py-8 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] text-[#00dbe9] md:flex-row md:px-12 z-20">
                    <p className="mb-4 text-[#b9cacb] md:mb-0">&copy; 2024 Zamaron Protocol. All rights reserved.</p>
                    <ul className="flex flex-wrap justify-center gap-6">
                        {['Terms of Service', 'Privacy Policy', 'Documentation', 'Community'].map((item) => (
                            <li key={item}><a className="text-[#849495] opacity-80 transition-all hover:text-[#00dbe9] hover:opacity-100" href="#">{item}</a></li>
                        ))}
                    </ul>
                </footer>
            </main>

            {/* FAB (Floating Action Button) - Search Quick-access */}
            <button className={`fixed right-8 w-14 h-14 bg-[#00f0ff] text-[#006970] rounded-full shadow-[0_0_20px_rgba(0,240,255,0.4)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 ${embedded ? 'bottom-8' : 'bottom-22'}`}>
                <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>add</span>
            </button>

        </div>
    );
};

export default UserManagement;
