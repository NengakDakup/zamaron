import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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

const Signup = () => {
    const navigate = useNavigate();
    const { connectWallet } = usePrivy();
    const { wallets } = useWallets();
    
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [walletAddress, setWalletAddress] = useState('');
    
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState(1);

    // Sync connected wallet address and advance to Step 2
    useEffect(() => {
        if (wallets && wallets.length > 0) {
            const activeAddress = wallets[0].address;
            setWalletAddress(activeAddress);
            setStep(2);
        }
    }, [wallets]);

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        if (!username || !email || !password) {
            setError('Please fill in alias, email, and password.');
            return;
        }

        setLoading(true);

        try {
            const res = await apiFetch('/api/v1/auth/register', {
                method: 'POST',
                body: { username, email, password, walletAddress }
            });

            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.error || 'Registration failed');
            }

            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            localStorage.setItem('isAdmin', data.user.role === 'Admin' ? 'true' : 'false');

            setStep(3);
            setTimeout(() => {
                navigate('/courses');
            }, 1000);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-[#10131a] text-[#e1e2eb] min-h-screen flex flex-col neural-bg font-['Geist'] text-[16px] leading-[24px] overflow-x-hidden selection:bg-[#00f0ff] selection:text-[#006970] antialiased">
            {/* TopNavBar */}
            <nav className="fixed top-0 w-full z-50 bg-white/5 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
                <div className="flex justify-between items-center px-[16px] md:px-[48px] h-20 max-w-[1280px] mx-auto">
                    <div className="font-['Sora'] text-[24px] leading-[32px] font-semibold text-[#00f0ff]">
                        Zamaron
                    </div>
                    <div>
                        <Link className="text-[#b9cacb] hover:brightness-125 hover:text-[#dbfcff] transition-all duration-300 font-['JetBrains_Mono'] text-[14px] leading-[20px] tracking-[0.05em] font-medium" to="/">
                            Return to Home
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-grow flex items-center justify-center pt-24 pb-12 px-[16px] md:px-[48px] relative text-left">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00f0ff]/10 rounded-full blur-[100px] pointer-events-none"></div>
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#b600f8]/10 rounded-full blur-[100px] pointer-events-none"></div>

                <div className="w-full max-w-lg z-10">
                    <div className="glass-panel rounded-xl border border-white/10 p-8 md:p-12 shadow-2xl relative overflow-hidden group">
                        <div className="text-center mb-10 relative z-10">
                            <h1 className="font-['Sora'] text-[32px] leading-[40px] font-semibold text-[#00f0ff] mb-2">Initialize Protocol</h1>
                            <p className="text-[#b9cacb] font-['Geist'] text-[16px] leading-[24px]">Create your Zamaron Guardian identity.</p>
                        </div>

                        {/* Progress Steps */}
                        <div className="flex justify-between items-center mb-10 relative z-10">
                            <div className="flex flex-col items-center gap-2 flex-1">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
                                    step >= 1 ? 'bg-[#00f0ff]/20 border-[#00f0ff] text-[#00f0ff] shadow-[0_0_10px_rgba(0,240,255,0.3)]' : 'bg-white/5 border-white/20 text-[#b9cacb]'
                                }`}>
                                    <Icon className="!text-sm">person</Icon>
                                </div>
                                <span className={`font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider ${step >= 1 ? 'text-[#00f0ff]' : 'text-[#b9cacb]'}`}>Account</span>
                            </div>
                            <div className="h-[1px] bg-white/10 flex-1 mx-2"></div>
                            <div className="flex flex-col items-center gap-2 flex-1">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
                                    step >= 2 ? 'bg-[#00f0ff]/20 border-[#00f0ff] text-[#00f0ff] shadow-[0_0_10px_rgba(0,240,255,0.3)]' : 'bg-white/5 border-white/20 text-[#b9cacb]'
                                }`}>
                                    <Icon className="!text-sm">shield</Icon>
                                </div>
                                <span className={`font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider ${step >= 2 ? 'text-[#00f0ff]' : 'text-[#b9cacb]'}`}>Security</span>
                            </div>
                            <div className="h-[1px] bg-white/10 flex-1 mx-2"></div>
                            <div className="flex flex-col items-center gap-2 flex-1">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
                                    step >= 3 ? 'bg-[#00f0ff]/20 border-[#00f0ff] text-[#00f0ff] shadow-[0_0_10px_rgba(0,240,255,0.3)]' : 'bg-white/5 border-white/20 text-[#b9cacb]'
                                }`}>
                                    <Icon className="!text-sm">verified</Icon>
                                </div>
                                <span className={`font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider ${step >= 3 ? 'text-[#00f0ff]' : 'text-[#b9cacb]'}`}>Verify</span>
                            </div>
                        </div>

                        {error && (
                            <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-300 text-xs font-mono">
                                {error}
                            </div>
                        )}

                        {step === 1 && (
                            <div className="space-y-6 relative z-10">
                                <button
                                    onClick={connectWallet}
                                    className="w-full flex items-center justify-center gap-3 py-4 rounded-lg bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-[#00f0ff] font-['JetBrains_Mono'] text-[14px] leading-[20px] tracking-[0.05em] font-medium hover:bg-[#00f0ff]/20 hover:border-[#00f0ff] hover:shadow-[0_0_20px_rgba(0,240,255,0.2)] transition-all duration-300 active:scale-95 group/btn"
                                >
                                    <Icon className="group-hover/btn:scale-110 transition-transform">account_balance_wallet</Icon>
                                    {walletAddress ? `Connected: ${walletAddress.substring(0, 15)}...` : 'Connect Web3 Wallet'}
                                </button>
                                <div className="flex items-center justify-center mt-6 mb-6">
                                    <div className="h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent w-full"></div>
                                    <span className="px-4 font-['JetBrains_Mono'] text-[12px] text-[#b9cacb]/50 uppercase tracking-widest whitespace-nowrap">Or Initialize Manually</span>
                                    <div className="h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent w-full"></div>
                                </div>

                                <button
                                    onClick={() => setStep(2)}
                                    className="w-full bg-[#00f0ff]/80 text-[#006970] py-4 rounded-lg font-['Sora'] text-[16px] leading-[24px] font-semibold hover:bg-[#00f0ff] hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all duration-300 flex items-center justify-center gap-2 group/next"
                                >
                                    Manual Setup
                                    <Icon className="group-hover/next:translate-x-1 transition-transform">arrow_forward</Icon>
                                </button>
                            </div>
                        )}

                        {step === 2 && (
                            <form onSubmit={handleRegister} className="space-y-6 relative z-10">
                                {walletAddress && (
                                    <div className="p-3.5 bg-[#00f0ff]/5 border border-[#00f0ff]/20 rounded-xl space-y-1">
                                        <span className="font-mono text-[9px] uppercase tracking-wider text-[#00f0ff] block">Linked Wallet Identity</span>
                                        <span className="font-mono text-xs text-[#b9cacb] truncate block">{walletAddress}</span>
                                    </div>
                                )}
                                <div className="space-y-2">
                                    <label className="font-['JetBrains_Mono'] text-[12px] text-[#b9cacb] uppercase tracking-wider block" htmlFor="username">Alias</label>
                                    <div className="relative">
                                        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 !text-sm">badge</Icon>
                                        <input
                                            className="w-full bg-black/40 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-[#00f0ff]"
                                            id="username"
                                            placeholder="e.g. CipherHound"
                                            type="text"
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="font-['JetBrains_Mono'] text-[12px] text-[#b9cacb] uppercase tracking-wider block" htmlFor="email">Email</label>
                                    <div className="relative">
                                        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 !text-sm">mail</Icon>
                                        <input
                                            className="w-full bg-black/40 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-[#00f0ff]"
                                            id="email"
                                            placeholder="relay@domain.com"
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="font-['JetBrains_Mono'] text-[12px] text-[#b9cacb] uppercase tracking-wider block" htmlFor="password">Security Phrase</label>
                                    <div className="relative">
                                        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 !text-sm">lock</Icon>
                                        <input
                                            className="w-full bg-black/40 border border-white/10 rounded-lg py-3 pl-10 pr-10 text-white focus:outline-none focus:border-[#00f0ff]"
                                            id="password"
                                            placeholder="••••••••••••"
                                            type={showPassword ? 'text' : 'password'}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#b9cacb]/50 hover:text-[#00f0ff] transition-colors"
                                        >
                                            <Icon className="!text-sm">{showPassword ? 'visibility_off' : 'visibility'}</Icon>
                                        </button>
                                    </div>
                                </div>
                                <div className="pt-4 flex gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        className="w-1/3 border border-white/10 text-white py-3 rounded-lg font-['Sora'] text-sm hover:bg-white/5 transition-all"
                                    >
                                        Back
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-2/3 bg-[#00f0ff] hover:bg-[#dbfcff] text-[#006970] py-3 rounded-lg font-['Sora'] text-sm font-semibold hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] disabled:opacity-50 transition-all flex items-center justify-center gap-2 group/submit"
                                    >
                                        {loading ? 'Initializing...' : 'Initialize Protocol'}
                                        <Icon className="group-hover/submit:translate-x-1 transition-transform !text-sm">arrow_forward</Icon>
                                    </button>
                                </div>
                            </form>
                        )}

                        {step === 3 && (
                            <div className="text-center py-6 space-y-4">
                                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
                                    <Icon className="!text-3xl">done</Icon>
                                </div>
                                <h3 className="font-['Space_Grotesk'] text-xl font-bold text-white">Identity Verified</h3>
                                <p className="text-[#b9cacb] text-xs">Access key signed successfully. Booting Zamaron OS...</p>
                            </div>
                        )}

                        <div className="mt-8 text-center relative z-10">
                            <p className="text-[#b9cacb]/70 font-['Geist'] text-[14px]">
                                Protocol already initialized?
                                <Link className="text-[#00f0ff] hover:text-[#00dbe9] hover:underline underline-offset-4 transition-colors font-['JetBrains_Mono'] text-[13px] ml-1" to="/login">Authenticate Here</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Signup;
