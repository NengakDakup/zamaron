import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { apiFetch } from '../../utils/api';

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

function Spinner() {
    return (
        <svg aria-hidden="true" className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" fill="currentColor" />
        </svg>
    );
}

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [authState, setAuthState] = useState('idle'); // 'idle' | 'authenticating' | 'granted'
    const [backgroundPosition, setBackgroundPosition] = useState('50% 50%, 0 0, 0 0');
    const navigate = useNavigate();

    // Check for expired session redirect flag
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        if (params.get('expired') === 'true') {
            setError('Session expired. Please log in again to continue.');
        }
    }, []);

    function handlePointerMove(event) {
        const x = (event.clientX / window.innerWidth) * 100;
        const y = (event.clientY / window.innerHeight) * 100;
        setBackgroundPosition(`${x}% ${y}%, 0 0, 0 0`);
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');
        if (!email || !password) {
            setError('Please enter both identity email and security phrase.');
            return;
        }

        setAuthState('authenticating');

        try {
            const res = await apiFetch('/api/v1/auth/login', {
                method: 'POST',
                body: { email, password }
            });

            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.error || 'Authentication rejected');
            }

            // Save session tokens
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            localStorage.setItem('isAdmin', data.user.role === 'Admin' ? 'true' : 'false');

            setAuthState('granted');
            setTimeout(() => {
                if (data.user.role === 'Admin') {
                    navigate('/admin/dashboard');
                } else {
                    navigate('/courses');
                }
            }, 1000);
        } catch (err) {
            setError(err.message);
            setAuthState('idle');
        }
    }

    return (
        <div
            className="relative h-screen w-full overflow-x-hidden overflow-y-auto bg-[#0b1326] text-[#e1e0fb]"
            onPointerMove={handlePointerMove}
            style={{
                backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(0,219,233,0.05) 0%, transparent 50%), linear-gradient(rgba(17,18,37,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(17,18,37,0.8) 1px, transparent 1px)',
                backgroundPosition,
                backgroundSize: '100% 100%, 40px 40px, 40px 40px'
            }}
        >
            <style>{`
                @keyframes terminal-pulse {
                    0%, 100% { opacity: .1; transform: scale(1); }
                    50% { opacity: .2; transform: scale(1.1); }
                }
                @keyframes terminal-scan {
                    0% { top: 0%; }
                    100% { top: 100%; }
                }
            `}</style>

            <div className="relative flex min-h-full w-full items-center justify-center p-4">
                <div className="pointer-events-none fixed inset-0 overflow-hidden">
                    <div className="absolute -left-1/4 -top-1/4 h-full w-full rounded-full bg-[#00f0ff] blur-[160px] [animation:terminal-pulse_8s_cubic-bezier(0.4,0,0.6,1)_infinite]" />
                    <div className="absolute -bottom-1/4 -right-1/4 h-full w-full rounded-full bg-[#cf5cff] blur-[160px] [animation:terminal-pulse_8s_cubic-bezier(0.4,0,0.6,1)_infinite] [animation-delay:-4s]" />
                </div>

                <main className="relative z-10 w-full max-w-[480px] text-left">
                    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_8px_32px_rgba(0,0,0,0.8)] backdrop-blur-[40px]">
                        <div className="absolute left-0 top-0 h-0.5 w-full bg-[#00f0ff]/10 [animation:terminal-scan_4s_linear_infinite]" />

                        <div className="mb-10 flex flex-col items-center">
                            <div className="mb-4 text-[#dbfcff]">
                                <Icon filled className="!text-5xl">security</Icon>
                            </div>
                            <h1 className="font-['Space_Grotesk'] text-[48px] leading-[52.8px] font-bold tracking-tighter text-[#dbfcff]">ZAMARON</h1>
                            <p className="mt-2 text-center font-['Space_Grotesk'] text-[32px] leading-[38.4px] font-semibold tracking-[-0.01em] text-[#b9cacb] opacity-80">Authenticate Operator</p>
                        </div>

                        {/* Error Alert */}
                        {error && (
                            <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-300 text-xs font-mono">
                                {error}
                            </div>
                        )}

                        <form className="space-y-8" onSubmit={handleSubmit}>
                            <div className="group relative">
                                <label className="mb-2 block font-['Hanken_Grotesk'] text-xs leading-none font-semibold tracking-widest text-[#b9cacb] uppercase opacity-60 transition-opacity group-focus-within:opacity-100" htmlFor="email">
                                    Terminal Identity (Email)
                                </label>
                                <div className="flex items-center">
                                    <Icon className="mr-3 !text-lg text-[#b9cacb]">alternate_email</Icon>
                                    <input
                                        className="w-full border-0 border-b border-[#b9cacb]/30 bg-transparent py-2 font-['Manrope'] text-[16px] leading-[25.6px] text-[#e1e0fb] outline-none transition-all placeholder:text-[#323348] focus:border-b-[#00f0ff] focus:shadow-[0_4px_12px_-4px_rgba(0,240,255,0.3)] focus:ring-0"
                                        id="email"
                                        placeholder="operator@zamaron.io"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="group relative">
                                <label className="mb-2 block font-['Hanken_Grotesk'] text-xs leading-none font-semibold tracking-widest text-[#b9cacb] uppercase opacity-60 transition-opacity group-focus-within:opacity-100" htmlFor="password">
                                    Access Key (Password)
                                </label>
                                <div className="flex items-center">
                                    <Icon className="mr-3 !text-lg text-[#b9cacb]">vpn_key</Icon>
                                    <input
                                        className="w-full border-0 border-b border-[#b9cacb]/30 bg-transparent py-2 font-['Manrope'] text-[16px] leading-[25.6px] text-[#e1e0fb] outline-none transition-all placeholder:text-[#323348] focus:border-b-[#00f0ff] focus:shadow-[0_4px_12px_-4px_rgba(0,240,255,0.3)] focus:ring-0"
                                        id="password"
                                        placeholder="••••••••••••"
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>

                            <button
                                className={`flex w-full items-center justify-center gap-3 rounded-lg py-4 font-['Space_Grotesk'] text-[24px] leading-[28.8px] font-medium tracking-[0.05em] transition-all active:scale-[0.98] ${authState === 'granted'
                                        ? 'bg-green-500 text-white shadow-[0_0_20px_rgba(34,197,94,0.35)]'
                                        : 'bg-[#00f0ff] text-[#00363a] hover:brightness-110 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                                    }`}
                                disabled={authState === 'authenticating'}
                                type="submit"
                            >
                                {authState === 'idle' && <><span>ENTER TERMINAL</span><Icon>bolt</Icon></>}
                                {authState === 'authenticating' && <><span>AUTHENTICATING...</span><Spinner /></>}
                                {authState === 'granted' && <><span>TERMINAL GRANTED</span><Icon>check_circle</Icon></>}
                            </button>

                            <div className="relative flex items-center py-2">
                                <div className="flex-grow border-t border-[#3b494b] opacity-30" />
                                <span className="mx-4 flex-shrink font-['Space_Grotesk'] text-xs leading-none font-semibold tracking-widest text-[#323348]">OR</span>
                                <div className="flex-grow border-t border-[#3b494b] opacity-30" />
                            </div>

                            <Link
                                to="/signup"
                                className="group flex w-full items-center justify-center gap-3 rounded-lg border border-[#3b494b] bg-[#27283d] py-4 font-['Manrope'] text-[16px] leading-[25.6px] transition-all hover:bg-[#323348] active:scale-[0.98] text-white"
                            >
                                <Icon className="text-[#dbfcff] transition-transform group-hover:scale-110 font-bold">person_add</Icon>
                                <span>Initialize New Identity (Sign Up)</span>
                            </Link>
                        </form>

                        <div className="mt-12 flex items-center justify-between border-t border-[#3b494b] pt-6 font-['Space_Grotesk'] text-xs leading-none font-semibold tracking-[0.1em] text-[#b9cacb] opacity-40">
                            <div className="flex items-center gap-2">
                                <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                                <span>SYSTEMS NOMINAL</span>
                            </div>
                            <span>NODE: 42.0.88.XC</span>
                        </div>
                    </div>

                    <footer className="mt-8 flex flex-col items-center gap-4">
                        <p className="font-['Space_Grotesk'] text-xs leading-none font-semibold tracking-widest text-[#b9cacb] uppercase opacity-40">
                            © 2024 ZAMARON ECOSYSTEM. ALL RIGHTS RESERVED.
                        </p>
                    </footer>
                </main>
            </div>
        </div>
    );
}
