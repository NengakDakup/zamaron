import { useState, useEffect } from 'react';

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

const DEFAULT_USERS = [
    { id: '1', name: 'Elena Vance', email: 'elena@blackmesa.org', wallet: '0xf291...3d99', plan: 'Pro', status: 'Active', completedCourses: 2 },
    { id: '2', name: 'Marcus Brody', email: 'brody@museum.org', wallet: '0x1a2b...3c4d', plan: 'Free', status: 'Active', completedCourses: 1 },
    { id: '3', name: 'Sarah Connor', email: 'sconnor@cyberdyne.net', wallet: '0x88f2...e321', plan: 'Enterprise', status: 'Active', completedCourses: 3 },
    { id: '4', name: 'Gordon Freeman', email: 'gfreeman@mesa.edu', wallet: '0x39a1...10bb', plan: 'Pro', status: 'Suspended', completedCourses: 0 }
];

const DEFAULT_PLANS = [
    { id: 'free', name: 'Free Tier', price: '$0', scanLimit: '10 scans/mo', features: 'Basic learning hub, Standard token scans' },
    { id: 'pro', name: 'Pro Protocol', price: '$29', scanLimit: 'Unlimited scans', features: 'Advanced course catalog, Priority AI Mentor, Deep contract audits' },
    { id: 'enterprise', name: 'Enterprise API', price: '$199', scanLimit: 'Unlimited scans', features: 'Dedicated RPC nodes, Web3 API access, Custom threat feeds' }
];

const DEFAULT_LOGS = [
    { id: '1', time: 'Just now', type: 'Audit', message: 'User Sarah Connor claimed Academy Certificate for DeFi Architecture 101', level: 'info' },
    { id: '2', time: '5m ago', type: 'Security', message: 'Token analyzer flagged 0x52bc...1a45 as Honeypot Scam (High Risk)', level: 'warning' },
    { id: '3', time: '20m ago', type: 'Access', message: 'Administrator activated simulated access override console', level: 'info' },
    { id: '4', time: '1h ago', type: 'Billing', message: 'Marcus Brody upgraded subscription plan profile to Free Tier', level: 'info' },
    { id: '5', time: '2h ago', type: 'Security', message: 'Tx Analyzer flagged address poisoning scan: 0x56bc...f53c8', level: 'warning' }
];

export default function AdminConsole() {
    const [activeTab, setActiveTab] = useState('users');
    const [users, setUsers] = useState([]);
    const [plans, setPlans] = useState([]);
    const [logs, setLogs] = useState([]);

    // Search and edit states
    const [userSearch, setUserSearch] = useState('');
    const [selectedUser, setSelectedUser] = useState(null);
    const [editPlan, setEditPlan] = useState('');
    const [editStatus, setEditStatus] = useState('');

    const [editingPlanId, setEditingPlanId] = useState(null);
    const [planPrice, setPlanPrice] = useState('');
    const [planScans, setPlanScans] = useState('');
    const [planFeatures, setPlanFeatures] = useState('');

    useEffect(() => {
        // Load Users
        const storedUsers = localStorage.getItem('admin_users');
        if (storedUsers) {
            setUsers(JSON.parse(storedUsers));
        } else {
            localStorage.setItem('admin_users', JSON.stringify(DEFAULT_USERS));
            setUsers(DEFAULT_USERS);
        }

        // Load Plans
        const storedPlans = localStorage.getItem('admin_plans');
        if (storedPlans) {
            setPlans(JSON.parse(storedPlans));
        } else {
            localStorage.setItem('admin_plans', JSON.stringify(DEFAULT_PLANS));
            setPlans(DEFAULT_PLANS);
        }

        // Load Logs
        const storedLogs = localStorage.getItem('admin_logs');
        if (storedLogs) {
            setLogs(JSON.parse(storedLogs));
        } else {
            localStorage.setItem('admin_logs', JSON.stringify(DEFAULT_LOGS));
            setLogs(DEFAULT_LOGS);
        }
    }, []);

    const addLog = (message, level = 'info', type = 'Audit') => {
        const newLog = {
            id: Date.now().toString(),
            time: 'Just now',
            type,
            message,
            level
        };
        const updatedLogs = [newLog, ...logs];
        setLogs(updatedLogs);
        localStorage.setItem('admin_logs', JSON.stringify(updatedLogs));
    };

    const handleSaveUserEdit = () => {
        if (!selectedUser) return;
        const updatedUsers = users.map(u => {
            if (u.id === selectedUser.id) {
                return { ...u, plan: editPlan, status: editStatus };
            }
            return u;
        });
        setUsers(updatedUsers);
        localStorage.setItem('admin_users', JSON.stringify(updatedUsers));
        addLog(`Updated profile for ${selectedUser.name} (Plan: ${editPlan}, Status: ${editStatus})`, 'info', 'Audit');
        setSelectedUser(null);
    };

    const handleEditPlanClick = (plan) => {
        setEditingPlanId(plan.id);
        setPlanPrice(plan.price);
        setPlanScans(plan.scanLimit);
        setPlanFeatures(plan.features);
    };

    const handleSavePlanEdit = (id) => {
        const updatedPlans = plans.map(p => {
            if (p.id === id) {
                return { ...p, price: planPrice, scanLimit: planScans, features: planFeatures };
            }
            return p;
        });
        setPlans(updatedPlans);
        localStorage.setItem('admin_plans', JSON.stringify(updatedPlans));
        const planName = plans.find(p => p.id === id)?.name || id;
        addLog(`Plan "${planName}" parameters updated by Admin (Price: ${planPrice})`, 'warning', 'Billing');
        setEditingPlanId(null);
    };

    const filteredUsers = users.filter(u =>
        u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
        u.email.toLowerCase().includes(userSearch.toLowerCase()) ||
        u.wallet.toLowerCase().includes(userSearch.toLowerCase())
    );

    return (
        <div className="p-8 max-w-[1280px] mx-auto w-full min-h-[calc(100vh-4rem)] flex flex-col text-left">
            <header className="mb-8">
                <h2 className="font-['Sora'] text-[32px] leading-10 font-bold text-[#00f0ff] mb-2 font-black">Admin Console</h2>
                <p className="text-[#b9cacb] max-w-3xl">
                    Configure plans, review system audit records, and manage active platform accounts.
                </p>
            </header>

            {/* Tabs */}
            <div className="flex bg-[#27283d]/40 border border-white/10 rounded-xl p-1 w-fit mb-6">
                <button
                    onClick={() => setActiveTab('users')}
                    className={`px-4 py-2 rounded-lg font-mono text-xs transition-all flex items-center gap-2 ${
                        activeTab === 'users' ? 'bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]/30' : 'text-[#b9cacb] hover:text-white'
                    }`}
                >
                    <Icon className="!text-sm">group</Icon>
                    User Directory
                </button>
                <button
                    onClick={() => setActiveTab('activity')}
                    className={`px-4 py-2 rounded-lg font-mono text-xs transition-all flex items-center gap-2 ${
                        activeTab === 'activity' ? 'bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]/30' : 'text-[#b9cacb] hover:text-white'
                    }`}
                >
                    <Icon className="!text-sm">analytics</Icon>
                    Platform Activity
                </button>
                <button
                    onClick={() => setActiveTab('plans')}
                    className={`px-4 py-2 rounded-lg font-mono text-xs transition-all flex items-center gap-2 ${
                        activeTab === 'plans' ? 'bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]/30' : 'text-[#b9cacb] hover:text-white'
                    }`}
                >
                    <Icon className="!text-sm">payments</Icon>
                    Plan Configurator
                </button>
            </div>

            {/* TAB CONTENT: USER DIRECTORY */}
            {activeTab === 'users' && (
                <div className="space-y-6">
                    <div className="flex items-center gap-4 max-w-md">
                        <div className="relative flex-1">
                            <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 !text-sm">search</Icon>
                            <input
                                type="text"
                                placeholder="Search by name, email, or wallet..."
                                value={userSearch}
                                onChange={(e) => setUserSearch(e.target.value)}
                                className="w-full bg-black/40 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#00f0ff]"
                            />
                        </div>
                    </div>

                    <div className="glass-panel rounded-2xl overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left font-mono text-xs text-[#b9cacb]">
                                <thead className="bg-black/20 border-b border-white/10 uppercase text-slate-400">
                                    <tr>
                                        <th className="px-6 py-4">User</th>
                                        <th className="px-6 py-4">Wallet</th>
                                        <th className="px-6 py-4">Plan</th>
                                        <th className="px-6 py-4">Academy Modules</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {filteredUsers.map(user => (
                                        <tr key={user.id} className="hover:bg-white/5 transition-colors">
                                            <td className="px-6 py-4">
                                                <p className="font-semibold text-white">{user.name}</p>
                                                <p className="text-[10px] text-slate-500 mt-0.5">{user.email}</p>
                                            </td>
                                            <td className="px-6 py-4 text-[#dbfcff]">{user.wallet}</td>
                                            <td className="px-6 py-4">
                                                <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-white font-semibold">
                                                    {user.plan}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">{user.completedCourses} completed</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold ${
                                                    user.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                                                }`}>
                                                    {user.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button
                                                    onClick={() => {
                                                        setSelectedUser(user);
                                                        setEditPlan(user.plan);
                                                        setEditStatus(user.status);
                                                    }}
                                                    className="text-[#00f0ff] hover:underline font-bold text-xs"
                                                >
                                                    Manage
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredUsers.length === 0 && (
                                        <tr>
                                            <td colSpan="6" className="text-center py-8 text-slate-500">No matching user records found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Manage User Modal */}
                    {selectedUser && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                            <div className="bg-[#111225] border border-white/15 p-6 rounded-2xl max-w-md w-full space-y-4">
                                <div className="flex justify-between items-center pb-2 border-b border-white/10">
                                    <h3 className="font-['Sora'] text-lg font-bold text-white">Manage User Access</h3>
                                    <button onClick={() => setSelectedUser(null)} className="text-slate-500 hover:text-white">
                                        <Icon>close</Icon>
                                    </button>
                                </div>
                                <div className="space-y-3 font-mono text-xs">
                                    <p><span className="text-slate-400">User:</span> {selectedUser.name}</p>
                                    <p><span className="text-slate-400">Wallet:</span> {selectedUser.wallet}</p>

                                    <div>
                                        <label className="block text-slate-400 mb-1">Assigned Plan</label>
                                        <select
                                            value={editPlan}
                                            onChange={(e) => setEditPlan(e.target.value)}
                                            className="w-full bg-[#27283d] border border-white/10 rounded-xl px-3 py-2 text-white"
                                        >
                                            <option value="Free">Free</option>
                                            <option value="Pro">Pro</option>
                                            <option value="Enterprise">Enterprise</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-slate-400 mb-1">Account Status</label>
                                        <select
                                            value={editStatus}
                                            onChange={(e) => setEditStatus(e.target.value)}
                                            className="w-full bg-[#27283d] border border-white/10 rounded-xl px-3 py-2 text-white"
                                        >
                                            <option value="Active">Active</option>
                                            <option value="Suspended">Suspended</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="flex gap-3 justify-end pt-2">
                                    <button
                                        onClick={() => setSelectedUser(null)}
                                        className="px-4 py-2 border border-white/10 rounded-xl text-xs text-white hover:bg-white/5"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleSaveUserEdit}
                                        className="px-4 py-2 bg-[#00f0ff] text-[#00363a] font-bold rounded-xl text-xs"
                                    >
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* TAB CONTENT: PLATFORM ACTIVITY LOGS */}
            {activeTab === 'activity' && (
                <div className="space-y-6">
                    <div className="flex justify-between items-center">
                        <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white">System Security & Activity Audit Log</h3>
                        <button
                            onClick={() => {
                                const cleared = [];
                                setLogs(cleared);
                                localStorage.setItem('admin_logs', JSON.stringify(cleared));
                            }}
                            className="text-xs font-mono text-rose-400 border border-rose-500/20 bg-rose-500/5 px-3 py-1.5 rounded-lg hover:bg-rose-500/10"
                        >
                            Clear Trail
                        </button>
                    </div>

                    <div className="glass-panel p-6 rounded-2xl font-mono text-xs space-y-4">
                        <div className="space-y-3">
                            {logs.map((log) => (
                                <div key={log.id} className="flex gap-4 p-3 rounded-lg bg-black/20 border border-white/5 items-start">
                                    <span className="text-slate-600 shrink-0">{log.time}</span>
                                    <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold shrink-0 ${
                                        log.level === 'warning' ? 'bg-rose-500/10 text-rose-400' : 'bg-[#00f0ff]/10 text-[#00f0ff]'
                                    }`}>
                                        {log.type}
                                    </span>
                                    <span className="text-[#b9cacb] flex-1">{log.message}</span>
                                </div>
                            ))}
                            {logs.length === 0 && (
                                <p className="text-center py-6 text-slate-500">No logged event indicators available.</p>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* TAB CONTENT: PLAN CONFIGURATOR */}
            {activeTab === 'plans' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {plans.map((plan) => (
                        <div key={plan.id} className="glass-panel p-6 rounded-2xl flex flex-col justify-between space-y-6 border-white/10 hover:border-[#00f0ff]/30 transition-all">
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <h3 className="font-['Sora'] text-lg font-bold text-white">{plan.name}</h3>
                                    <Icon className="text-[#00f0ff]">payments</Icon>
                                </div>

                                {editingPlanId === plan.id ? (
                                    <div className="space-y-3 font-mono text-xs">
                                        <div>
                                            <label className="block text-slate-500 mb-1">Pricing (e.g. $49)</label>
                                            <input
                                                type="text"
                                                value={planPrice}
                                                onChange={(e) => setPlanPrice(e.target.value)}
                                                className="w-full bg-[#27283d] border border-white/10 rounded-xl px-3 py-1.5 text-white"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-slate-500 mb-1">Scan Limits</label>
                                            <input
                                                type="text"
                                                value={planScans}
                                                onChange={(e) => setPlanScans(e.target.value)}
                                                className="w-full bg-[#27283d] border border-white/10 rounded-xl px-3 py-1.5 text-white"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-slate-500 mb-1">Features Summary</label>
                                            <textarea
                                                value={planFeatures}
                                                onChange={(e) => setPlanFeatures(e.target.value)}
                                                className="w-full bg-[#27283d] border border-white/10 rounded-xl px-3 py-1.5 text-white h-20"
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        <p className="text-3xl font-black font-mono text-[#00f0ff]">{plan.price}<span className="text-xs text-[#b9cacb] font-normal">/mo</span></p>
                                        <p className="font-mono text-xs text-slate-400">Scan Limit: {plan.scanLimit}</p>
                                        <p className="text-xs text-[#b9cacb] leading-relaxed mt-4 bg-black/20 p-3 border border-white/5 rounded-xl">{plan.features}</p>
                                    </div>
                                )}
                            </div>

                            <div>
                                {editingPlanId === plan.id ? (
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => setEditingPlanId(null)}
                                            className="w-1/2 py-2 border border-white/10 text-white rounded-lg text-xs font-mono"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={() => handleSavePlanEdit(plan.id)}
                                            className="w-1/2 py-2 bg-[#00f0ff] text-[#00363a] font-bold rounded-lg text-xs font-mono"
                                        >
                                            Save
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        onClick={() => handleEditPlanClick(plan)}
                                        className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-lg text-xs font-mono"
                                    >
                                        Configure Tier Parameters
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
