import { Link } from 'react-router-dom';

export default function AdminSidebar({ nested = false, activeTab = 'Dashboard' }) {
    if (nested) return null;

    const navItems = [
        { label: 'Dashboard', icon: 'dashboard', to: '/dashboard' },
        { label: 'Users', icon: 'group', to: '/dashboard/users' },
        { label: 'Courses', icon: 'school', to: '/dashboard/courses' },
        { label: 'Audit Logs', icon: 'security', to: '/dashboard/audit-logs' },
        { label: 'API Config', icon: 'settings_ethernet', to: '/dashboard/apis' },
        { label: 'Financials', icon: 'payments', to: '/dashboard/financials' },
        { label: 'Support', icon: 'inbox', to: '/dashboard/support-messages' }
    ];

    return (
        <aside className="w-72 bg-[#10131a] border-r border-white/10 flex flex-col p-6 shrink-0 h-full justify-between z-50 backdrop-blur-2xl shadow-2xl">
            <div>
                <div className="mb-12">
                    <h1 className="text-[24px] font-bold text-[#00f0ff] tracking-tight font-['Sora'] leading-[32px]">Zamaron Admin</h1>
                    <p className="text-[14px] font-['JetBrains_Mono'] text-[#b9cacb] opacity-60 mt-1">Operations Master</p>
                </div>

                <nav className="space-y-2">
                    {navItems.map((item, idx) => (
                        <Link
                            key={idx}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-[16px] transition-all duration-300 ${item.label === activeTab ? 'text-[#00dbe9] bg-white/10 border-r-2 border-[#00dbe9] font-semibold scale-95' : 'text-[#b9cacb] hover:text-[#00dbe9] hover:bg-white/5'}`}
                            to={item.to}
                        >
                            <span className="material-symbols-outlined text-xl">{item.icon}</span>
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </nav>
            </div>

            <div className="mt-auto pt-6 border-t border-white/10 shrink-0">
                <div className="flex items-center gap-4">
                    <img alt="Admin User Profile" className="w-10 h-10 rounded-full border border-[#00dbe9]/30 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDacJHkLC0VrnBmkQBtdVLYBZAZgaas_d4oG44yXgz3LfWJOUHbZdBrdYsfnGXnhkFrwcJyHgykUkymZr-5d3RJNbkHGEF7EGBMH1qg80y33ppE_UO0y--KcN-RsOMVLc7W-UbYmQmWcTj3T9LpQWCs_r7sggYgHAfE283X-rZd2I9y9ymwqxvBB69vFcYfWa_mwkhjmku_0CUJwCKkj2Ij7QoK3hZD78l5hRci-pTNj09e7neWjQbIcIKjCPmU49a425hoRrYREk_" />
                    <div>
                        <p className="font-['JetBrains_Mono'] text-xs text-[#00dbe9] font-bold uppercase tracking-wider">System Health</p>
                        <p className="text-sm font-bold text-white mt-0.5">99.9%</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
