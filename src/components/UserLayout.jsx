import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate, Navigate } from 'react-router-dom';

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

export default function UserLayout() {
    const location = useLocation();
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Simple reactive simulation of admin mode
    const [isAdmin, setIsAdmin] = useState(() => {
        return localStorage.getItem('isAdmin') === 'true';
    });

    const toggleAdmin = () => {
        const next = !isAdmin;
        setIsAdmin(next);
        localStorage.setItem('isAdmin', String(next));

        // If disabling admin, and currently on the admin console pages, redirect to courses
        if (!next && location.pathname.includes('/admin')) {
            navigate('/courses');
        }
    };

    // Route Authorization Guard
    const token = localStorage.getItem('token');
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // Role Guard for admin endpoints
    if (location.pathname.includes('/admin') && !isAdmin) {
        return <Navigate to="/courses" replace />;
    }

    const navigation = [
        { label: 'Learning Hub', icon: 'school', to: '/courses' },
        { label: 'Token Analyzer', icon: 'token', to: '/token-analyzer' },
        { label: 'Transaction Analyzer', icon: 'receipt_long', to: '/tx-analyzer' },
        { label: 'Wallet Explorer', icon: 'account_balance_wallet', to: '/wallet-explorer' },
        { label: 'My Profile', icon: 'person', to: '/profile' },
        ...(isAdmin ? [
            { label: 'Admin Dashboard', icon: 'admin_panel_settings', to: '/admin/dashboard' },
            { label: 'User Directory', icon: 'group', to: '/admin/users' },
            { label: 'Course Editor', icon: 'auto_stories', to: '/admin/courses' }
        ] : [])
    ];

    const getNavTitle = () => {
        const path = location.pathname;
        const match = navigation.find((item) => path.includes(item.to));
        if (match) return match.label;
        return 'Zamaron OS';
    };

    const handleSignOut = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('isAdmin');
        navigate('/login');
    };

    return (
        <div className="relative h-screen w-full overflow-x-hidden overflow-y-auto bg-[#10131a] font-['Geist'] text-[#e1e2eb] antialiased">
            {/* Global User Background Atmosphere */}
            <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_1px_1px,#00dbe9_1px,transparent_0)] bg-[size:32px_32px] opacity-5" />
            <div className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-br from-[#00f0ff]/5 to-transparent" />

            {/* Mobile Sidebar Backdrop Overlay */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            {/* User Sidebar */}
            <nav className={`fixed left-0 top-0 z-50 h-screen w-64 flex-col border-r bg-white/5 border-white/10 py-12 shadow-xl backdrop-blur-[40px] transition-transform duration-300 md:translate-x-0 md:flex ${isMobileMenuOpen ? 'translate-x-0 flex' : '-translate-x-full hidden'}`}>
                <div className="mb-12 px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00f0ff]/30 bg-[#00f0ff]/20 text-[#dbfcff]">
                            <Icon>security</Icon>
                        </div>
                        <div>
                            <h1 className="font-['Sora'] text-lg font-bold leading-tight text-white">Zamaron OS</h1>
                            <p className="mt-1 font-['JetBrains_Mono'] text-[10px] font-semibold tracking-widest uppercase text-[#00dbe9]">Verified Protocol</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-1 flex-col gap-2 px-4 overflow-y-auto custom-scrollbar">
                    {navigation.map((item) => {
                        const isActive = location.pathname.includes(item.to);
                        return (
                            <Link
                                onClick={() => setIsMobileMenuOpen(false)}
                                key={item.label}
                                className={`flex items-center gap-4 rounded-lg px-4 py-3 transition-all duration-300 ${isActive
                                    ? 'border-l-2 border-[#00f0ff] bg-[#00f0ff]/10 font-medium text-[#00f0ff] backdrop-blur-md'
                                    : 'text-[#b9cacb] hover:bg-white/5 hover:text-white'
                                    }`}
                                to={item.to}
                            >
                                <Icon filled={isActive}>{item.icon}</Icon>
                                {item.label}
                            </Link>
                        );
                    })}
                </div>

                {/* User Sidebar Bottom Actions */}
                <div className="mt-auto px-4 pt-4 border-t border-white/10">
                    <div className="space-y-1">
                        <button
                            onClick={handleSignOut}
                            className="w-full flex items-center gap-3 rounded-lg px-4 py-2 text-sm text-[#b9cacb]/70 transition-all hover:bg-white/5 hover:text-white"
                        >
                            <Icon className="!text-[18px]">logout</Icon>
                            Sign Out
                        </button>
                    </div>
                </div>
            </nav>

            {/* Main Content Area */}
            <div className="relative z-10 ml-0 flex min-h-screen flex-1 flex-col md:ml-64 md:w-[calc(100%-16rem)] text-left">
                {/* User Top Navbar */}
                <header className="fixed right-0 top-0 z-40 flex h-16 w-full items-center justify-between border-b bg-white/5 border-white/10 px-6 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] backdrop-blur-[20px] md:w-[calc(100%-16rem)]">
                    <div className="flex items-center gap-2 md:gap-4">
                        <button onClick={() => setIsMobileMenuOpen(true)} className="mr-2 text-[#00dbe9] hover:text-white md:hidden">
                            <Icon>menu</Icon>
                        </button>
                        <h1 className="font-['Sora'] text-[20px] leading-8 font-bold text-[#00f0ff] md:text-[24px]">
                            {getNavTitle()}
                        </h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-mono border ${isAdmin
                                ? 'bg-purple-500/10 border-purple-500/20 text-purple-400'
                                : 'bg-[#00f0ff]/10 border-[#00f0ff]/20 text-[#00f0ff]'
                            }`}>
                            Role: {isAdmin ? 'Administrator' : 'Standard User'}
                        </span>
                        <button
                            onClick={() => navigate('/profile')}
                            className="h-8 w-8 overflow-hidden rounded-full border border-white/10 ring-1 ring-white/10 hover:border-[#00f0ff] hover:scale-105 transition-all focus:outline-none"
                            title="View Profile"
                        >
                            <img alt="User profile avatar" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlN9S18axX9GgztiFcUoO02IX11bwip49_pIJdUelmwLk2fiv8FdU3IULd57j6DccZdzPXtXmiwAq5N3IIJ8G8070kkLlk5cyhxvQdG0wN4Iaa3xCS81lrQ1eba_Xh43Fz_QxEih_dLHBbh9s2pmTRJkIZhIgpkW6po4KGfNesHUz1r7rRSIDlmUcEIaBhyEO_S5RATcK0mk3-TjNKeHmhA96-5c2WcjD4uwmQFGlNiHl0w0JwXhqTVJyJ9XRIgGjL23JmqUR4FUhF" />
                        </button>
                    </div>
                </header>

                <main className="flex-1 w-full pt-16">
                    <Outlet context={{ isAdmin, toggleAdmin }} />
                </main>
            </div>
        </div>
    );
}
