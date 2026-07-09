import { useNavigate } from 'react-router-dom';
import MainHeader from './MainHeader';

const Index = () => {
    const navigate = useNavigate();
    const isLoggedIn = localStorage.getItem('token') !== null;
    const launchPath = isLoggedIn ? '/courses' : '/login';

    return (
        <div className="bg-[#111225] text-[#e1e0fb] font-['Manrope'] text-[16px] leading-[1.6] overflow-x-hidden min-h-screen flex flex-col relative matrix-bg antialiased selection:bg-[#00dbe9]/30">

            <MainHeader 
                buttonText={isLoggedIn ? "Launch App" : "Log In"} 
                onButtonClick={() => navigate(launchPath)} 
            />

            {/* Main Content Canvas */}
            <main className="flex-grow pt-32 pb-[64px] relative max-w-[1280px] mx-auto w-full px-[24px] z-10 text-left">

                {/* Hero Section */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-[24px] items-center min-h-[716px] mb-[64px] relative">

                    {/* Holographic Background Elements */}
                    <div className="absolute top-1/4 left-10 text-[#00dbe9] opacity-30 holo-float text-4xl pointer-events-none">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>currency_bitcoin</span>
                    </div>
                    <div className="absolute bottom-1/4 right-20 text-[#cf5cff] opacity-40 holo-float font-['Space_Grotesk'] text-[24px] font-medium tracking-[0.05em] pointer-events-none">
                        0x7F4...A19
                    </div>

                    <div className="lg:col-span-6 space-y-8 z-20">
                        <h1 className="font-['Space_Grotesk'] text-[48px] leading-[1.1] tracking-[-0.02em] font-bold text-transparent bg-clip-text bg-gradient-to-br from-[#dbfcff] to-[#cf5cff]">
                            Learn Crypto. Detect Scams. Stay Protected.
                        </h1>
                        <p className="font-['Manrope'] text-[16px] text-[#b9cacb] max-w-lg">
                            Navigate the digital frontier with institutional-grade intelligence. Our verification engines analyze, verify, and secure your transactions and tokens before you interact.
                        </p>
                        <div className="flex flex-wrap gap-4 pt-4">
                            <button
                                onClick={() => navigate(launchPath)}
                                className="backdrop-blur-[20px] bg-gradient-to-br from-white/5 to-white/[0.01] border border-[#00dbe9] font-['Space_Grotesk'] text-[12px] font-semibold tracking-[0.1em] px-8 py-4 rounded-lg text-[#00dbe9] hover:bg-[#00dbe9] hover:text-[#00363a] transition-all duration-300 shadow-[0_0_20px_rgba(0,219,233,0.3)] flex items-center gap-2"
                            >
                                Get Started
                                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                            </button>
                            <button
                                onClick={() => navigate(isLoggedIn ? '/token-analyzer' : '/login')}
                                className="backdrop-blur-[20px] bg-gradient-to-br from-white/5 to-white/[0.01] border border-[#cf5cff] font-['Space_Grotesk'] text-[12px] font-semibold tracking-[0.1em] px-8 py-4 rounded-lg text-[#cf5cff] hover:bg-[#cf5cff] hover:text-[#520071] transition-all duration-300 shadow-[0_0_20px_rgba(207,92,255,0.3)] flex items-center gap-2"
                            >
                                Run Scam Check
                                <span className="material-symbols-outlined text-[18px]">security</span>
                            </button>
                        </div>

                        {/* Trust Bar */}
                        <div className="pt-12 border-t border-white/5 flex items-center gap-4 text-[#b9cacb] whitespace-nowrap overflow-x-auto hide-scrollbar">
                            <span className="font-['Space_Grotesk'] text-[10px] font-semibold uppercase tracking-[0.1em] text-[#00dbe9]">
                                Trusted Security Suite
                            </span>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-1.5">
                                    <span className="material-symbols-outlined text-[#ecb2ff] text-[12px]">school</span>
                                    <span className="font-['Space_Grotesk'] font-semibold tracking-[0.1em] text-[10px]">Learn Safely</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <span className="material-symbols-outlined text-[#00dbe9] text-[12px]">verified</span>
                                    <span className="font-['Space_Grotesk'] font-semibold tracking-[0.1em] text-[10px]">Verify Projects</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <span className="material-symbols-outlined text-[#ffb4ab] text-[12px]">notifications_active</span>
                                    <span className="font-['Space_Grotesk'] font-semibold tracking-[0.1em] text-[10px]">Stay Alert</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Hero Imagery */}
                    <div className="lg:col-span-6 relative h-[500px] flex justify-center items-center">
                        {/* AI Brain/Laptop Composition */}
                        <div
                            className="absolute inset-0 bg-center bg-no-repeat bg-contain opacity-80"
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDDitylg1uGy_bSeLcWm1htpDRpnL5_8b3gXGT38uZMwQw6m0Ua4-D9vixt2zX0ITJ4uefTW71Lnq-u4O1Hb3SuWzJp6A118JD2NGv_AgJIo5DSlYOCmV71dBwVxtu_i-NsyDB8h3dH6kus17vXUCtNk_R3HXKk8-PXT5Joeh4NgVSmydOCvF-GgXcDa0PQfxvZS4ARHd4KE1rInh0j20X2-ZHLb297gsMNsacZuuW8EM1m1U3uvdCsfnokW9VkviysqlAf8cTlDANY')" }}
                        ></div>
                        {/* Overlay glow */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111225] via-transparent to-transparent"></div>
                    </div>
                </section>

                {/* Features Bento Grid */}
                <section className="mb-[64px] relative z-20">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        {/* Feature 1 */}
                        <div
                            onClick={() => navigate(isLoggedIn ? '/courses' : '/login')}
                            className="backdrop-blur-[20px] bg-gradient-to-br from-white/5 to-white/[0.01] border border-white/10 rounded-xl p-[24px] flex flex-col gap-4 group hover:shadow-[0_0_20px_rgba(0,219,233,0.3)] hover:border-[#00dbe9]/30 transition-all duration-500 cursor-pointer"
                        >
                            <div className="w-12 h-12 rounded-lg bg-[#00dbe9]/10 flex items-center justify-center border border-[#00dbe9]/30">
                                <span className="material-symbols-outlined text-[#00dbe9] text-2xl">school</span>
                            </div>
                            <div className="bg-[#1d1e32]/50 px-3 py-1 rounded-full border border-white/5 w-fit">
                                <span className="font-['Space_Grotesk'] text-[12px] font-semibold tracking-[0.1em] text-[#00dbe9]">Academy</span>
                            </div>
                            <h3 className="font-['Space_Grotesk'] text-[24px] font-semibold tracking-[-0.01em] text-[#dbfcff]">Learning Hub</h3>
                            <p className="font-['Manrope'] text-[16px] text-[#b9cacb] flex-grow">
                                Learn the architecture of decentralized protocols and common Web3 exploits. Admin dashboard allows module upload and updates.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div
                            onClick={() => navigate(isLoggedIn ? '/token-analyzer' : '/login')}
                            className="backdrop-blur-[20px] bg-gradient-to-br from-white/5 to-white/[0.01] border border-[#cf5cff]/30 rounded-xl p-[24px] flex flex-col gap-4 md:-translate-y-8 group hover:shadow-[0_0_20px_rgba(207,92,255,0.3)] hover:border-[#cf5cff]/50 transition-all duration-500 relative overflow-hidden cursor-pointer"
                        >
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#cf5cff]/20 blur-3xl rounded-full"></div>
                            <div className="w-12 h-12 rounded-lg bg-[#cf5cff]/10 flex items-center justify-center border border-[#cf5cff]/30 relative z-10">
                                <span className="material-symbols-outlined text-[#cf5cff] text-2xl">token</span>
                            </div>
                            <div className="bg-[#1d1e32]/50 px-3 py-1 rounded-full border border-white/5 w-fit relative z-10">
                                <span className="font-['Space_Grotesk'] text-[12px] font-semibold tracking-[0.1em] text-[#cf5cff]">Analyzer</span>
                            </div>
                            <h3 className="font-['Space_Grotesk'] text-[24px] font-semibold tracking-[-0.01em] text-[#f8d8ff] relative z-10">Token Analyzer</h3>
                            <p className="font-['Manrope'] text-[16px] text-[#b9cacb] flex-grow relative z-10">
                                Trace smart contract parameters, examine honeypot traps, check renounced ownerships, and evaluate swap buy/sell tax limits instantly.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div
                            onClick={() => navigate(isLoggedIn ? '/tx-analyzer' : '/login')}
                            className="backdrop-blur-[20px] bg-gradient-to-br from-white/5 to-white/[0.01] border border-white/10 rounded-xl p-[24px] flex flex-col gap-4 group hover:shadow-[0_0_20px_rgba(0,219,233,0.3)] hover:border-[#00dbe9]/30 transition-all duration-500 cursor-pointer"
                        >
                            <div className="w-12 h-12 rounded-lg bg-[#00dbe9]/10 flex items-center justify-center border border-[#00dbe9]/30">
                                <span className="material-symbols-outlined text-[#00dbe9] text-2xl">receipt_long</span>
                            </div>
                            <div className="bg-[#1d1e32]/50 px-3 py-1 rounded-full border border-white/5 w-fit">
                                <span className="font-['Space_Grotesk'] text-[12px] font-semibold tracking-[0.1em] text-[#00dbe9]">Trace</span>
                            </div>
                            <h3 className="font-['Space_Grotesk'] text-[24px] font-semibold tracking-[-0.01em] text-[#dbfcff]">Tx Scam Analyzer</h3>
                            <p className="font-['Manrope'] text-[16px] text-[#b9cacb] flex-grow">
                                Decompile Ethereum transactions on the fly. Uncover hidden approval targets, phishing logs, and sneaky address poisoning campaigns.
                            </p>
                        </div>

                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="w-full flex flex-col items-center gap-6 py-12 border-t border-white/5 bg-slate-950 mt-auto relative z-20">
                <div className="font-bold text-slate-200 font-['Space_Grotesk'] text-xl">ZAMARON</div>
                <div className="flex flex-wrap justify-center gap-8">
                    <a className="font-['Space_Grotesk'] text-xs uppercase tracking-widest text-slate-600 hover:text-cyan-400 transition-colors hover:opacity-80" href="#">Security Audit</a>
                    <a className="font-['Space_Grotesk'] text-xs uppercase tracking-widest text-slate-600 hover:text-cyan-400 transition-colors hover:opacity-80" href="#">Privacy Matrix</a>
                    <a className="font-['Space_Grotesk'] text-xs uppercase tracking-widest text-slate-600 hover:text-cyan-400 transition-colors hover:opacity-80" href="#">Terms of Intel</a>
                </div>
                <div className="font-['Space_Grotesk'] text-xs uppercase tracking-widest text-slate-600">
                    © 2024 ZAMARON PROTOCOL. SECURE THE FRONTIER.
                </div>
            </footer>
        </div>
    );
};

export default Index;
