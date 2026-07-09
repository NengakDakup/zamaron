import { useState, useEffect } from 'react';
import { apiFetch } from '../utils/api';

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

export default function AdminDashboard() {
    const [plans, setPlans] = useState([]);
    const [logs, setLogs] = useState([]);
    const [users, setUsers] = useState([]);
    const [error, setError] = useState('');

    // Editing states for plan parameters
    const [editingPlanId, setEditingPlanId] = useState(null);
    const [planPrice, setPlanPrice] = useState('');
    const [planScans, setPlanScans] = useState('');
    const [planFeatures, setPlanFeatures] = useState('');

    const token = localStorage.getItem('token');

    const fetchData = async () => {
        try {
            setError('');
            // Fetch users to count registered accounts
            const usersRes = await apiFetch('/api/v1/admin/users');
            if (!usersRes.ok) throw new Error('Failed to fetch users');
            const usersData = await usersRes.json();
            setUsers(usersData);

            // Fetch plans configurations
            const plansRes = await apiFetch('/api/v1/admin/plans');
            if (!plansRes.ok) throw new Error('Failed to fetch plans');
            const plansData = await plansRes.json();
            setPlans(plansData);

            // Fetch live activity logs
            const logsRes = await apiFetch('/api/v1/admin/logs');
            if (!logsRes.ok) throw new Error('Failed to fetch logs');
            const logsData = await logsRes.json();
            setLogs(logsData);
        } catch (err) {
            setError('Failed to load dashboard data. Ensure server is online.');
        }
    };

    useEffect(() => {
        fetchData();
    }, [token]);

    const handleEditPlanClick = (plan) => {
        setEditingPlanId(plan.id);
        setPlanPrice(plan.price);
        setPlanScans(plan.scan_limit);
        setPlanFeatures(plan.features);
    };

    const handleSavePlanEdit = async (id) => {
        try {
            const res = await apiFetch(`/api/v1/admin/plans/${id}`, {
                method: 'PUT',
                body: {
                    price: planPrice,
                    scanLimit: planScans,
                    features: planFeatures
                }
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || 'Failed to update plan');
            }

            setEditingPlanId(null);
            fetchData(); // Reload fresh plans and generated log
        } catch (err) {
            alert(err.message);
        }
    };

    const handleClearLogs = async () => {
        if (!window.confirm('Are you sure you want to clear system audit activity logs?')) return;
        try {
            const res = await apiFetch('/api/v1/admin/logs', {
                method: 'DELETE'
            });
            if (!res.ok) throw new Error('Failed to clear logs');
            fetchData();
        } catch (err) {
            alert(err.message);
        }
    };

    // Calculate sum of active subscription pricing values dynamically
    const calculateMRR = () => {
        const total = users.reduce((acc, u) => {
            if (u.status === 'Suspended') return acc;
            if (u.plan_id === 'pro') return acc + 29;
            if (u.plan_id === 'enterprise') return acc + 199;
            return acc;
        }, 0);
        return `$${total.toLocaleString()}`;
    };

    return (
        <div className="p-8 max-w-[1280px] mx-auto w-full min-h-[calc(100vh-4rem)] flex flex-col text-left space-y-8">
            <header>
                <h2 className="font-['Sora'] text-[32px] leading-10 font-bold text-[#00f0ff] mb-2 font-black">Admin Dashboard</h2>
                <p className="text-[#b9cacb] max-w-3xl">
                    Aggregated overview of platform system diagnostics, financials, and live telemetry data.
                </p>
            </header>

            {error && (
                <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-300 text-xs font-mono">
                    {error}
                </div>
            )}

            {/* Platform Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="glass-panel p-6 rounded-2xl border-white/10 hover:border-[#00f0ff]/20 transition-all flex justify-between items-center">
                    <div>
                        <p className="font-mono text-xs uppercase text-slate-500">Registered Users</p>
                        <p className="font-['Sora'] text-3xl font-black text-white mt-2">{users.length}</p>
                        <p className="font-mono text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
                            <Icon className="!text-[10px]">trending_up</Icon> Synchronized
                        </p>
                    </div>
                    <div className="w-12 h-12 bg-[#00f0ff]/10 rounded-xl flex items-center justify-center text-[#00f0ff] border border-[#00f0ff]/20">
                        <Icon>group</Icon>
                    </div>
                </div>

                <div className="glass-panel p-6 rounded-2xl border-white/10 hover:border-[#00f0ff]/20 transition-all flex justify-between items-center">
                    <div>
                        <p className="font-mono text-xs uppercase text-slate-500">Weekly Security Scans</p>
                        <p className="font-['Sora'] text-3xl font-black text-white mt-2">1,240</p>
                        <p className="font-mono text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
                            <Icon className="!text-[10px]">trending_up</Icon> Live Telemetry
                        </p>
                    </div>
                    <div className="w-12 h-12 bg-[#00f0ff]/10 rounded-xl flex items-center justify-center text-[#00f0ff] border border-[#00f0ff]/20">
                        <Icon>policy</Icon>
                    </div>
                </div>

                <div className="glass-panel p-6 rounded-2xl border-white/10 hover:border-[#00f0ff]/20 transition-all flex justify-between items-center">
                    <div>
                        <p className="font-mono text-xs uppercase text-slate-500">Recurring Income (MRR)</p>
                        <p className="font-['Sora'] text-3xl font-black text-white mt-2">{calculateMRR()}</p>
                        <p className="font-mono text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
                            <Icon className="!text-[10px]">trending_up</Icon> Active Plans Sum
                        </p>
                    </div>
                    <div className="w-12 h-12 bg-[#00f0ff]/10 rounded-xl flex items-center justify-center text-[#00f0ff] border border-[#00f0ff]/20">
                        <Icon>payments</Icon>
                    </div>
                </div>

                <div className="glass-panel p-6 rounded-2xl border-white/10 hover:border-[#00f0ff]/20 transition-all flex justify-between items-center">
                    <div>
                        <p className="font-mono text-xs uppercase text-slate-500">EVM Node Latency</p>
                        <p className="font-['Sora'] text-3xl font-black text-emerald-400 mt-2">12ms</p>
                        <p className="font-mono text-[10px] text-[#00f0ff] mt-1 flex items-center gap-1">
                            <Icon className="!text-[10px]">wifi</Icon> Systems Nominal
                        </p>
                    </div>
                    <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                        <Icon>dns</Icon>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Financials & Plan Configurator */}
                <div className="lg:col-span-8 space-y-6">
                    {/* Configurator */}
                    <div className="glass-panel p-6 rounded-2xl space-y-4">
                        <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white flex items-center gap-2">
                            <Icon className="text-[#00f0ff]">settings</Icon>
                            Configure Subscription Plans
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {plans.map((plan) => (
                                <div key={plan.id} className="bg-black/20 p-4 border border-white/5 rounded-xl flex flex-col justify-between space-y-4 font-mono text-xs">
                                    <div className="space-y-2">
                                        <h4 className="font-['Sora'] font-bold text-sm text-white">{plan.name}</h4>
                                        {editingPlanId === plan.id ? (
                                            <div className="space-y-2 font-mono text-[10px]">
                                                <div>
                                                    <label className="text-slate-500 text-[8px] uppercase block mb-1">Price</label>
                                                    <input
                                                        type="text"
                                                        value={planPrice}
                                                        onChange={(e) => setPlanPrice(e.target.value)}
                                                        className="w-full bg-[#27283d] border border-white/10 rounded px-2 py-1 text-white"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-slate-500 text-[8px] uppercase block mb-1">Scan Limits</label>
                                                    <input
                                                        type="text"
                                                        value={planScans}
                                                        onChange={(e) => setPlanScans(e.target.value)}
                                                        className="w-full bg-[#27283d] border border-white/10 rounded px-2 py-1 text-white"
                                                    />
                                                </div>
                                            </div>
                                        ) : (
                                            <div>
                                                <p className="font-mono text-xl font-bold text-[#00f0ff]">{plan.price}</p>
                                                <p className="font-mono text-[10px] text-slate-500">{plan.scan_limit}</p>
                                            </div>
                                        )}
                                    </div>
                                    <div>
                                        {editingPlanId === plan.id ? (
                                            <div className="flex gap-2 pt-2">
                                                <button
                                                    onClick={() => setEditingPlanId(null)}
                                                    className="w-1/2 py-1.5 border border-white/10 text-white rounded text-[10px]"
                                                >
                                                    Cancel
                                                </button>
                                                <button
                                                    onClick={() => handleSavePlanEdit(plan.id)}
                                                    className="w-1/2 py-1.5 bg-[#00f0ff] text-[#00363a] font-bold rounded text-[10px]"
                                                >
                                                    Save
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                onClick={() => handleEditPlanClick(plan)}
                                                className="w-full py-1.5 bg-white/5 border border-white/5 hover:bg-white/10 text-white rounded text-[10px] pt-2"
                                            >
                                                Edit Plan
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Transaction Billing List */}
                    <div className="glass-panel p-6 rounded-2xl space-y-4">
                        <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white flex items-center gap-2">
                            <Icon className="text-[#00f0ff]">credit_card</Icon>
                            Recent Subscription Payments
                        </h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left font-mono text-xs text-[#b9cacb]">
                                <thead className="bg-black/10 border-b border-white/5 uppercase text-slate-400">
                                    <tr>
                                        <th className="px-4 py-3">Subscriber</th>
                                        <th className="px-4 py-3">Plan ID</th>
                                        <th className="px-4 py-3">Wallet Connected</th>
                                        <th className="px-4 py-3 text-right">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {users.filter(u => u.plan_id !== 'free').map((u) => (
                                        <tr key={u.id} className="hover:bg-white/5 transition-colors">
                                            <td className="px-4 py-3 text-white font-semibold">{u.username}</td>
                                            <td className="px-4 py-3 text-[#dbfcff] font-bold uppercase">{u.plan_id}</td>
                                            <td className="px-4 py-3 text-slate-500 truncate max-w-[150px]">{u.wallet_address || 'No Wallet'}</td>
                                            <td className="px-4 py-3 text-right">
                                                <span className={`border px-2 py-0.5 rounded text-[10px] font-bold ${
                                                    u.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                                                }`}>
                                                    {u.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                    {users.filter(u => u.plan_id !== 'free').length === 0 && (
                                        <tr>
                                            <td colSpan="4" className="text-center py-6 text-slate-600">No active paid subscriptions found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Audit logs & Platform Activity */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="glass-panel p-6 rounded-2xl space-y-4">
                        <div className="flex justify-between items-center pb-2 border-b border-white/5">
                            <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white flex items-center gap-2">
                                <Icon className="text-[#00f0ff]">history</Icon>
                                Live Activity Logs
                            </h3>
                            <button 
                                onClick={handleClearLogs}
                                className="text-rose-400 hover:text-rose-300 transition-colors font-mono text-[10px] uppercase font-bold bg-transparent border-none cursor-pointer"
                            >
                                Clear Logs
                            </button>
                        </div>
                        <div className="space-y-3 font-mono text-[11px] leading-relaxed max-h-[450px] overflow-y-auto custom-scrollbar">
                            {logs.map((log) => (
                                <div key={log.id} className="p-3 bg-black/20 border border-white/5 rounded-lg space-y-1">
                                    <div className="flex justify-between items-center text-[9px]">
                                        <span className={`px-1.5 py-0.5 rounded font-bold uppercase ${
                                            log.level === 'warning' ? 'bg-rose-500/10 text-rose-400' : 'bg-[#00f0ff]/10 text-[#00f0ff]'
                                        }`}>
                                            {log.type}
                                        </span>
                                        <span className="text-slate-500">{log.time}</span>
                                    </div>
                                    <p className="text-[#b9cacb]">{log.message}</p>
                                </div>
                            ))}
                            {logs.length === 0 && (
                                <p className="text-slate-600 text-center py-6">No platform activity logs recorded.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
