import { Link } from 'react-router-dom';

export default function AdminHeader({ isScrolled, searchPlaceholder = "Search..." }) {
    return (
        <header className={`absolute inset-x-0 top-0 h-20 flex justify-between items-center px-12 border-b transition-all duration-300 z-40 ${isScrolled ? 'bg-gradient-to-br from-white/[0.07] to-transparent backdrop-blur-[20px] border-white/10 shadow-lg shadow-black/10' : 'bg-transparent border-transparent'}`}>
            <div className="flex items-center gap-8">
                <div className="relative w-80">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-[#b9cacb]">search</span>
                    <input className="w-full bg-[#191c22] border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-[#00dbe9]/50 text-white transition-all placeholder:text-[#b9cacb]/40" placeholder={searchPlaceholder} type="text" />
                </div>
                <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
                    <Link className="text-[#b9cacb] hover:text-[#e1e2eb] transition-all" to="#">Network Status</Link>
                    <Link className="text-[#b9cacb] hover:text-[#e1e2eb] transition-all" to="#">Node Clusters</Link>
                    <Link className="text-[#00dbe9] font-bold border-b-2 border-[#00dbe9] pb-1 transition-all" to="#">Security Ops</Link>
                </nav>
            </div>

            <div className="flex items-center gap-6 shrink-0 text-[#b9cacb]">
                <button className="material-symbols-outlined hover:text-[#00dbe9] transition-all">notifications</button>
                <Link className="material-symbols-outlined hover:text-[#00dbe9] transition-all" to="/profile">settings</Link>
                <Link className="material-symbols-outlined hover:text-[#00dbe9] transition-all" to="/support">help_outline</Link>
                <div className="h-8 w-px bg-white/10 mx-2"></div>
                <Link to="/profile">
                    <img alt="Admin Profile Avatar" className="w-10 h-10 rounded-lg border border-white/20 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDacJHkLC0VrnBmkQBtdVLYBZAZgaas_d4oG44yXgz3LfWJOUHbZdBrdYsfnGXnhkFrwcJyHgykUkymZr-5d3RJNbkHGEF7EGBMH1qg80y33ppE_UO0y--KcN-RsOMVLc7W-UbYmQmWcTj3T9LpQWCs_r7sggYgHAfE283X-rZd2I9y9ymwqxvBB69vFcYfWa_mwkhjmku_0CUJwCKkj2Ij7QoK3hZD78l5hRci-pTNj09e7neWjQbIcIKjCPmU49a425hoRrYREk_" />
                </Link>
            </div>
        </header>
    );
}
