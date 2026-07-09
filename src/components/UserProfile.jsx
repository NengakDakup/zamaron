import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { usePrivy, useWallets } from '@privy-io/react-auth';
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

export default function UserProfile() {
    const { isAdmin } = useOutletContext();
    const { connectWallet } = usePrivy();
    const { wallets } = useWallets();

    const [user, setUser] = useState(() => {
        const localUser = localStorage.getItem('user');
        return localUser ? JSON.parse(localUser) : { username: '', email: '', wallet_address: '', role: 'User', plan_id: 'free' };
    });

    const [username, setUsername] = useState(user.username || '');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [walletAddress, setWalletAddress] = useState(user.wallet_address || '');
    
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    
    // Explicit connection flag to prevent automatic race condition re-linking
    const [isLinking, setIsLinking] = useState(false);

    // Fetch fresh profile state on load
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) return;

        apiFetch('/api/v1/auth/verify')
        .then(res => {
            if (!res.ok) throw new Error('Session validation failed');
            return res.json();
        })
        .then(data => {
            setUser(data.user);
            setUsername(data.user.username);
            setWalletAddress(data.user.wallet_address || '');
            localStorage.setItem('user', JSON.stringify(data.user));
        })
        .catch(() => {
            // Ignore, fallback to local storage
        });
    }, []);

    // Sync Privy wallet connections to database ONLY when user initiated "Link Wallet"
    useEffect(() => {
        if (isLinking && wallets && wallets.length > 0) {
            const activeAddress = wallets[0].address;
            setWalletAddress(activeAddress);
            handleUpdateProfile(null, activeAddress);
            setIsLinking(false);
        }
    }, [wallets, isLinking]);

    const handleUpdateProfile = async (e, customWallet = undefined) => {
        if (e) e.preventDefault();
        setError('');
        setSuccess('');

        if (!username) {
            setError('Guardian Alias is required.');
            return;
        }

        if (password && password !== confirmPassword) {
            setError('Security phrase confirmation does not match.');
            return;
        }

        setLoading(true);

        const targetWallet = customWallet !== undefined ? customWallet : walletAddress;

        try {
            const token = localStorage.getItem('token');
            const res = await apiFetch('/api/v1/auth/profile', {
                method: 'PUT',
                body: { username, password, walletAddress: targetWallet }
            });

            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.error || 'Profile update failed');
            }

            setUser(data.user);
            setUsername(data.user.username);
            setWalletAddress(data.user.wallet_address || '');
            localStorage.setItem('user', JSON.stringify(data.user));
            
            setSuccess('Protocol profile updated successfully.');
            setPassword('');
            setConfirmPassword('');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleLinkWalletClick = () => {
        setIsLinking(true);
        connectWallet();
    };

    const handleUnlinkWallet = async () => {
        setError('');
        setSuccess('');
        setIsLinking(false);

        // Terminate wallet connection in the Privy session
        if (wallets && wallets.length > 0) {
            try {
                for (const wallet of wallets) {
                    if (wallet.disconnect) {
                        await wallet.disconnect();
                    }
                }
            } catch (err) {
                console.warn('Privy session disconnect warning:', err);
            }
        }

        // Clear local state and update backend database
        setWalletAddress('');
        await handleUpdateProfile(null, '');
    };

    const handleUpgradePlan = async (planId) => {
        setError('');
        setSuccess('');
        
        try {
            const res = await apiFetch('/api/v1/auth/plan', {
                method: 'PUT',
                body: { planId }
            });

            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.error || 'Failed to update plan tier.');
            }

            setSuccess(`Subscription tier updated to ${planId.toUpperCase()} successfully.`);
            setUser(data.user);
            localStorage.setItem('user', JSON.stringify(data.user));
        } catch (err) {
            setError(err.message || 'Unable to update subscription at this time.');
        }
    };

    return (
        <div className="p-8 max-w-[1280px] mx-auto w-full min-h-[calc(100vh-4rem)] flex flex-col text-left">
            <header className="mb-8">
                <h2 className="font-['Sora'] text-[32px] leading-10 font-bold text-[#00f0ff] mb-2">My Profile</h2>
                <p className="text-[#b9cacb] max-w-2xl">
                    Manage your credentials, verify security levels, and monitor active subscriptions for your Guardian account.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Panel: Profile Info Summary Card */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="glass-panel p-6 rounded-2xl border-white/10 relative overflow-hidden space-y-6">
                        <div className="flex flex-col items-center text-center space-y-4 pt-4 pb-2 border-b border-white/5">
                            <div className="h-20 w-20 rounded-full border-2 border-[#00f0ff] overflow-hidden bg-black/40 flex items-center justify-center">
                                <img 
                                    alt="User avatar" 
                                    className="h-full w-full object-cover" 
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlN9S18axX9GgztiFcUoO02IX11bwip49_pIJdUelmwLk2fiv8FdU3IULd57j6DccZdzPXtXmiwAq5N3IIJ8G8070kkLlk5cyhxvQdG0wN4Iaa3xCS81lrQ1eba_Xh43Fz_QxEih_dLHBbh9s2pmTRJkIZhIgpkW6po4KGfNesHUz1r7rRSIDlmUcEIaBhyEO_S5RATcK0mk3-TjNKeHmhA96-5c2WcjD4uwmQFGlNiHl0w0JwXhqTVJyJ9XRIgGjL23JmqUR4FUhF" 
                                />
                            </div>
                            <div>
                                <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white">{user.username}</h3>
                                <p className="font-mono text-xs text-[#00f0ff] mt-0.5">{user.email}</p>
                            </div>
                        </div>

                        {/* Status Grid */}
                        <div className="space-y-4 font-mono text-xs text-[#b9cacb]">
                            <div className="flex justify-between py-1.5 border-b border-white/5">
                                <span>Verification Level</span>
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                    user.role === 'Admin'
                                        ? 'bg-purple-500/10 border border-purple-500/20 text-purple-400'
                                        : 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-400'
                                }`}>
                                    {user.role === 'Admin' ? 'Administrator' : 'Verified Operator'}
                                </span>
                            </div>
                            <div className="flex justify-between py-1.5 border-b border-white/5">
                                <span>Active Plan</span>
                                <span className="text-[#dbfcff] font-bold capitalize">{user.plan_id || 'Free'} Tier</span>
                            </div>
                            <div className="flex justify-between py-1.5 border-b border-white/5 font-mono">
                                <span>Scan Usage</span>
                                <span className="text-[#00f0ff] font-bold">
                                    {user.plan_id === 'free' ? `${user.scans_this_month || 0} / 10 scans` : 'Unlimited'}
                                </span>
                            </div>
                            <div className="flex justify-between py-1.5 border-b border-white/5">
                                <span>Guardian Node ID</span>
                                <span>ZAM-{user.id || 'N/A'}-NODE</span>
                            </div>
                            
                            {/* Connected Wallet Section with Privy connect */}
                            <div className="flex flex-col gap-1 py-1.5">
                                <div className="flex justify-between items-center">
                                    <span>Linked Web3 Wallet</span>
                                    {walletAddress ? (
                                        <button 
                                            onClick={handleUnlinkWallet}
                                            className="text-rose-400 hover:text-rose-300 transition-colors text-[10px] font-bold uppercase tracking-wider bg-transparent border-none cursor-pointer"
                                        >
                                            Unlink
                                        </button>
                                    ) : (
                                        <button 
                                            onClick={handleLinkWalletClick}
                                            className="text-[#00f0ff] hover:text-[#dbfcff] transition-colors text-[10px] font-bold uppercase tracking-wider bg-transparent border-none cursor-pointer"
                                        >
                                            Link Wallet
                                        </button>
                                    )}
                                </div>
                                <span className="text-[#00f0ff] select-all truncate text-[11px] bg-black/40 px-2.5 py-1.5 rounded-lg border border-white/5 mt-1">
                                    {walletAddress || 'No Wallet Linked'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Account Modification Card */}
                <div className="lg:col-span-8 space-y-6">
                    <div className="glass-panel p-6 rounded-2xl border-white/10 relative overflow-hidden">
                        <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white mb-6 flex items-center gap-2">
                            <Icon className="text-[#00f0ff]">settings</Icon>
                            Configure Protocol Credentials
                        </h3>

                        {error && (
                            <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-300 text-xs font-mono">
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-300 text-xs font-mono">
                                {success}
                            </div>
                        )}

                        <form onSubmit={handleUpdateProfile} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Alias input */}
                                <div className="space-y-2">
                                    <label className="font-['JetBrains_Mono'] text-xs text-[#b9cacb] uppercase tracking-wider block" htmlFor="alias">
                                        Guardian Alias (Username)
                                    </label>
                                    <input
                                        type="text"
                                        id="alias"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00f0ff] font-mono text-sm transition-all"
                                    />
                                </div>

                                {/* Email input (Disabled) */}
                                <div className="space-y-2">
                                    <label className="font-['JetBrains_Mono'] text-xs text-slate-500 uppercase tracking-wider block" htmlFor="email-disabled">
                                        Comm Channel (Email - Read-Only)
                                    </label>
                                    <input
                                        type="email"
                                        id="email-disabled"
                                        value={user.email}
                                        disabled
                                        className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-slate-500 font-mono text-sm cursor-not-allowed"
                                    />
                                </div>
                            </div>

                            <div className="border-t border-white/5 pt-6 space-y-4">
                                <h4 className="font-['Space_Grotesk'] text-sm font-semibold text-white uppercase tracking-wider">
                                    Update Security Phrase (Optional)
                                </h4>
                                <p className="text-slate-500 text-xs leading-normal">
                                    To update your security phrase, fill in both password fields below. Leave blank to retain your current access credentials.
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* New Password */}
                                    <div className="space-y-2">
                                        <label className="font-['JetBrains_Mono'] text-xs text-[#b9cacb] uppercase tracking-wider block" htmlFor="new-password">
                                            New Security Phrase
                                        </label>
                                        <input
                                            type="password"
                                            id="new-password"
                                            placeholder="••••••••••••"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00f0ff] font-mono text-sm transition-all"
                                        />
                                    </div>

                                    {/* Confirm New Password */}
                                    <div className="space-y-2">
                                        <label className="font-['JetBrains_Mono'] text-xs text-[#b9cacb] uppercase tracking-wider block" htmlFor="confirm-password">
                                            Confirm New Phrase
                                        </label>
                                        <input
                                            type="password"
                                            id="confirm-password"
                                            placeholder="••••••••••••"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00f0ff] font-mono text-sm transition-all"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-white/5 flex justify-end">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="bg-[#00f0ff] hover:bg-[#dbfcff] text-[#00363a] font-bold px-6 py-3 rounded-xl disabled:opacity-50 transition-all shadow-[0_0_15px_rgba(0,240,255,0.2)] text-sm"
                                >
                                    {loading ? 'Committing Changes...' : 'Save Configuration'}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Subscription Upgrades Card */}
                    <div className="glass-panel p-6 rounded-2xl border-white/10 relative overflow-hidden space-y-6">
                        <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white mb-2 flex items-center gap-2">
                            <Icon className="text-[#00f0ff]">workspace_premium</Icon>
                            Protocol Access Subscriptions
                        </h3>
                        <p className="text-slate-500 text-xs">
                            Upgrade your security clearance credentials to increase or eliminate monthly API and scan query limits.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Free Plan */}
                            <div className={`p-4 rounded-xl border transition-all ${user.plan_id === 'free' ? 'border-[#00f0ff] bg-[#00f0ff]/5' : 'border-white/5 bg-black/20'}`}>
                                <h4 className="font-['Space_Grotesk'] text-sm font-bold text-white uppercase">Free Tier</h4>
                                <p className="font-['Sora'] text-2xl font-black text-[#00f0ff] mt-2">$0</p>
                                <p className="text-[10px] text-slate-500 font-mono mt-1">10 scans / month</p>
                                <button
                                    disabled={user.plan_id === 'free'}
                                    onClick={() => handleUpgradePlan('free')}
                                    className="w-full mt-4 bg-white/5 hover:bg-white/10 text-white font-mono text-xs py-2 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {user.plan_id === 'free' ? 'Active Plan' : 'Downgrade'}
                                </button>
                            </div>

                            {/* Pro Plan */}
                            <div className={`p-4 rounded-xl border transition-all ${user.plan_id === 'pro' ? 'border-[#00f0ff] bg-[#00f0ff]/5' : 'border-white/5 bg-black/20'}`}>
                                <h4 className="font-['Space_Grotesk'] text-sm font-bold text-white uppercase">Pro Protocol</h4>
                                <p className="font-['Sora'] text-2xl font-black text-[#00f0ff] mt-2">$29<span className="text-xs font-mono text-slate-500">/mo</span></p>
                                <p className="text-[10px] text-slate-500 font-mono mt-1">Unlimited scans</p>
                                <button
                                    disabled={user.plan_id === 'pro'}
                                    onClick={() => handleUpgradePlan('pro')}
                                    className="w-full mt-4 bg-[#00f0ff] hover:bg-[#dbfcff] text-[#00363a] font-bold text-xs py-2 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {user.plan_id === 'pro' ? 'Active Plan' : 'Upgrade Pro'}
                                </button>
                            </div>

                            {/* Enterprise Plan */}
                            <div className={`p-4 rounded-xl border transition-all ${user.plan_id === 'enterprise' ? 'border-[#00f0ff] bg-[#00f0ff]/5' : 'border-white/5 bg-black/20'}`}>
                                <h4 className="font-['Space_Grotesk'] text-sm font-bold text-white uppercase">Enterprise API</h4>
                                <p className="font-['Sora'] text-2xl font-black text-[#00f0ff] mt-2">$199<span className="text-xs font-mono text-slate-500">/mo</span></p>
                                <p className="text-[10px] text-slate-500 font-mono mt-1">Unlimited scans</p>
                                <button
                                    disabled={user.plan_id === 'enterprise'}
                                    onClick={() => handleUpgradePlan('enterprise')}
                                    className="w-full mt-4 bg-purple-500 hover:bg-purple-400 text-white font-bold text-xs py-2 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {user.plan_id === 'enterprise' ? 'Active Plan' : 'Go Enterprise'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
