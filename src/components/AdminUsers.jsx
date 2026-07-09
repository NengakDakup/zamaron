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

export default function AdminUsers() {
    const [users, setUsers] = useState([]);
    const [userSearch, setUserSearch] = useState('');
    const [selectedUser, setSelectedUser] = useState(null);
    const [editPlan, setEditPlan] = useState('free');
    const [editStatus, setEditStatus] = useState('Active');
    const [error, setError] = useState('');

    const token = localStorage.getItem('token');

    const fetchUsersList = async () => {
        try {
            setError('');
            const res = await apiFetch('/api/v1/admin/users');
            if (!res.ok) throw new Error('Failed to load registered users directory');
            const data = await res.json();
            setUsers(data);
        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        fetchUsersList();
    }, [token]);

    const handleSaveUserEdit = async () => {
        if (!selectedUser) return;
        try {
            const res = await apiFetch(`/api/v1/admin/users/${selectedUser.id}`, {
                method: 'PUT',
                body: {
                    plan: editPlan,
                    status: editStatus
                }
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || 'Failed to update user profile');
            }

            setSelectedUser(null);
            fetchUsersList(); // Reload fresh user lists and logs
        } catch (err) {
            alert(err.message);
        }
    };

    const activeUsersCount = users.filter(u => u.status === 'Active').length;
    const proUsersCount = users.filter(u => u.plan_id === 'pro' || u.plan_id === 'enterprise').length;

    const filteredUsers = users.filter(u =>
        (u.username && u.username.toLowerCase().includes(userSearch.toLowerCase())) ||
        (u.email && u.email.toLowerCase().includes(userSearch.toLowerCase())) ||
        (u.wallet_address && u.wallet_address.toLowerCase().includes(userSearch.toLowerCase()))
    );

    return (
        <div className="p-8 max-w-[1280px] mx-auto w-full min-h-[calc(100vh-4rem)] flex flex-col text-left space-y-8">
            <header>
                <h2 className="font-['Sora'] text-[32px] leading-10 font-bold text-[#00f0ff] mb-2 font-black">User Directory</h2>
                <p className="text-[#b9cacb] max-w-3xl">
                    Inspect user registration logs, allocate subscription roles, and monitor individual completion progress.
                </p>
            </header>

            {error && (
                <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-300 text-xs font-mono">
                    {error}
                </div>
            )}

            {/* Summary metrics for users */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-panel p-5 rounded-2xl border-white/10 flex justify-between items-center">
                    <div>
                        <p className="font-mono text-xs text-slate-500">Active Directory Accounts</p>
                        <p className="font-['Sora'] text-2xl font-black text-white mt-1">{activeUsersCount} / {users.length}</p>
                    </div>
                    <Icon className="text-[#00f0ff]">how_to_reg</Icon>
                </div>
                <div className="glass-panel p-5 rounded-2xl border-white/10 flex justify-between items-center">
                    <div>
                        <p className="font-mono text-xs text-slate-500">Paid Subscribers</p>
                        <p className="font-['Sora'] text-2xl font-black text-white mt-1">{proUsersCount} users</p>
                    </div>
                    <Icon className="text-[#00f0ff]">stars</Icon>
                </div>
                <div className="glass-panel p-5 rounded-2xl border-white/10 flex justify-between items-center">
                    <div>
                        <p className="font-mono text-xs text-slate-500">Total Synchronized Accounts</p>
                        <p className="font-['Sora'] text-2xl font-black text-white mt-1">{users.length} profiles</p>
                    </div>
                    <Icon className="text-[#00f0ff]">group</Icon>
                </div>
            </div>

            <div className="space-y-6">
                <div className="flex items-center gap-4 max-w-md">
                    <div className="relative flex-1">
                        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 !text-sm">search</Icon>
                        <input
                            type="text"
                            placeholder="Search by username, email, or key..."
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
                                    <th className="px-6 py-4">User Details</th>
                                    <th className="px-6 py-4">Wallet Key</th>
                                    <th className="px-6 py-4">Subscribed Plan</th>
                                    <th className="px-6 py-4">Security Role</th>
                                    <th className="px-6 py-4">Access Status</th>
                                    <th className="px-6 py-4 text-right">Settings</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {filteredUsers.map(user => (
                                    <tr key={user.id} className="hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4">
                                            <p className="font-semibold text-white">{user.username}</p>
                                            <p className="text-[10px] text-slate-500 mt-0.5">{user.email}</p>
                                        </td>
                                        <td className="px-6 py-4 text-[#dbfcff] truncate max-w-[200px]" title={user.wallet_address}>
                                            {user.wallet_address || 'No Connected Wallet'}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="px-2.5 py-0.5 rounded bg-white/5 border border-white/10 text-white font-semibold capitalize">
                                                {user.plan_id}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-[#00f0ff] font-semibold">{user.role}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-0.5 rounded text-[10px] uppercase font-bold ${
                                                user.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                                            }`}>
                                                {user.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => {
                                                    setSelectedUser(user);
                                                    setEditPlan(user.plan_id);
                                                    setEditStatus(user.status);
                                                }}
                                                className="text-[#00f0ff] hover:underline font-bold text-xs bg-transparent border-none cursor-pointer"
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
            </div>

            {/* Manage User Modal */}
            {selectedUser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                    <div className="glass-panel border-white/15 p-6 rounded-2xl max-w-md w-full space-y-4">
                        <div className="flex justify-between items-center pb-2 border-b border-white/10">
                            <h3 className="font-['Sora'] text-lg font-bold text-white">Manage User Access</h3>
                            <button onClick={() => setSelectedUser(null)} className="text-slate-500 hover:text-white">
                                <Icon>close</Icon>
                            </button>
                        </div>
                        <div className="space-y-3 font-mono text-xs">
                            <p><span className="text-slate-400">User Alias:</span> {selectedUser.username}</p>
                            <p><span className="text-slate-400">Wallet:</span> {selectedUser.wallet_address || 'None'}</p>

                            <div>
                                <label className="block text-slate-400 mb-1">Assigned Plan</label>
                                <select
                                    value={editPlan}
                                    onChange={(e) => setEditPlan(e.target.value)}
                                    className="w-full bg-[#27283d] border border-white/10 rounded-xl px-3 py-2 text-white capitalize"
                                >
                                    <option value="free">free</option>
                                    <option value="pro">pro</option>
                                    <option value="enterprise">enterprise</option>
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
                                className="px-4 py-2 border border-white/10 rounded-xl text-xs text-white hover:bg-white/5 bg-transparent"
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
    );
}
