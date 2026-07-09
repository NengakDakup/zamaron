import { Link } from 'react-router-dom';

const Detector = ({ embedded = false }) => {
    return (
        <div className={`antialiased font-['Geist'] text-[16px] leading-[24px] text-[#e1e2eb] relative flex flex-col overflow-x-hidden ${embedded ? 'min-h-[calc(100vh-4rem)]' : 'min-h-screen'}`}>

            {/* Global Background Layer */}
            <div className="fixed inset-0 z-[-1] bg-[#0b0e14] pointer-events-none">
                <div className="absolute inset-0 bg-particles"></div>
                {/* Decorative subtle background glow */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00f0ff]/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-[#b600f8]/5 rounded-full blur-[150px]"></div>
            </div>

            {!embedded && <div className="fixed inset-x-0 top-0 z-50 flex h-20 items-center border-b border-white/10 bg-[#10131a]/90 px-6 backdrop-blur-xl md:px-12">
                <Link className="font-['Sora'] text-xl font-bold text-[#00f0ff]" to="/">ZAMARON</Link>
            </div>}

            {/* Main Content Canvas */}
            <main className={`mx-auto flex w-full max-w-[1280px] flex-grow flex-col px-4 pb-16 md:px-12 ${embedded ? 'gap-12 pt-10 md:gap-16 md:pt-12' : 'gap-16 pt-32 md:gap-24'}`}>

                {/* Hero Section for Tools */}
                <section className="relative mx-auto max-w-3xl space-y-4 text-center">
                    <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00f0ff]/10 blur-[90px]" />
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#00f0ff]/20 bg-[#00f0ff]/10 px-4 py-1.5 font-['JetBrains_Mono'] text-xs uppercase tracking-[0.12em] text-[#00f0ff]">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-[#00f0ff]" />
                        Security suite online
                    </span>
                    <h1 className="font-['Sora'] text-[32px] leading-[40px] font-bold tracking-[-0.01em] text-[#dbfcff] md:text-[44px] md:leading-[52px]">
                        AI-Powered Defense
                    </h1>
                    <p className="text-[17px] leading-[27px] text-[#b9cacb]">
                        Deploying advanced machine learning to neutralize sophisticated Web3 threats. Uncompromising clarity through premium forensic tools.
                    </p>
                </section>

                {/* Tool 1: Scam Detector */}
                <section className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">

                    {/* Content */}
                    <div className="order-2 space-y-7 md:col-span-6 md:order-1">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="material-symbols-outlined text-[#00f0ff]" style={{ fontVariationSettings: "'FILL' 1" }}>troubleshoot</span>
                                <h2 className="font-['Sora'] text-[32px] leading-[40px] font-semibold tracking-tight text-[#00dbe9]">Scam Detector</h2>
                            </div>
                            <p className="text-[16px] leading-[24px] text-[#b9cacb]">
                                Our flagship pattern recognition engine instantly cross-references smart contract bytecode against millions of known malicious vectors. It provides an immediate, binary risk assessment within a high-fidelity visual interface.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-start gap-4">
                                {/* Circle Icon uses glass-panel successfully without overriding specific background utilities */}
                                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-xl">
                                    <span className="w-2 h-2 rounded-full bg-[#ffb4ab] shadow-[0_0_10px_rgba(255,180,171,0.5)]"></span>
                                </div>
                                <div>
                                    <h4 className="text-[18px] font-semibold text-[#e1e2eb] mb-1">High Risk Identification</h4>
                                    <p className="text-[14px] text-[#b9cacb]">Detects hidden mint functions, owner privileges, and proxy upgrade patterns instantly.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-xl">
                                    <span className="w-2 h-2 rounded-full bg-[#00f0ff] shadow-[0_0_20px_rgba(0,240,255,0.2)]"></span>
                                </div>
                                <div>
                                    <h4 className="text-[18px] font-semibold text-[#e1e2eb] mb-1">Safe Indicator Verification</h4>
                                    <p className="text-[14px] text-[#b9cacb]">Cryptographic proof of locked liquidity and renounced ownership displayed clearly.</p>
                                </div>
                            </div>
                        </div>

                        {/* BUTTON BORDER FIXED: Removed .glass-panel to allow explicit border styling */}
                        <Link className="inline-flex items-center gap-2 rounded-lg border border-[#00f0ff]/40 bg-[#00f0ff]/10 px-6 py-3 font-['JetBrains_Mono'] text-[14px] font-medium tracking-[0.05em] text-[#00f0ff] transition-all duration-300 hover:bg-[#00f0ff] hover:text-[#006970] hover:shadow-[0_0_24px_rgba(0,240,255,0.3)]" to="/ai-scam-detector">
                            <span className="material-symbols-outlined !text-[18px]">radar</span>
                            Initiate Scan
                        </Link>
                    </div>

                    {/* Visual (Bento/Glass Prism style) */}
                    <div className="relative order-1 flex min-h-[390px] items-center justify-center md:col-span-6 md:order-2">

                        {/* Decorative background elements behind the glass */}
                        <div
                            className="absolute inset-0 opacity-5 z-0 pointer-events-none"
                            style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')" }}
                        ></div>

                        {/* Main Glass Panel / Phone-like interface */}
                        <div className="relative z-10 flex h-[390px] w-full max-w-sm flex-col overflow-hidden rounded-2xl border border-[#00f0ff]/20 bg-[#11151d]/80 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.5),0_0_40px_rgba(0,240,255,0.08)] backdrop-blur-[30px]">

                            {/* Scanner overlay effect */}
                            <div className="absolute inset-0 bg-gradient-to-b from-[#00f0ff]/20 to-transparent h-16 animate-scan pointer-events-none"></div>

                            <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                                <span className="font-mono text-[12px] text-[#00dbe9] tracking-wider">Contract Analysis</span>
                                <span className="material-symbols-outlined text-[#00f0ff] text-sm">memory</span>
                            </div>

                            <div className="flex-grow flex flex-col space-y-4 font-mono text-[12px] tracking-wide">
                                <div className="data-stream-item py-2 text-[#b9cacb]">
                                    &gt; Checking bytecode integrity...
                                </div>
                                <div className="data-stream-item py-2 text-[#b9cacb]">
                                    &gt; Analyzing constructor...
                                </div>
                                <div className="data-stream-item py-2 text-[#00f0ff]">
                                    [OK] Liquidity Locked (99%)
                                </div>
                                <div className="data-stream-item py-2 text-[#ffb4ab]">
                                    [WARN] Hidden Mint Function Detected
                                </div>

                                {/* Scam Detection Chip: Fixed by removing .glass-panel so custom bg and border work */}
                                <div className="mt-auto flex items-center justify-center p-4 bg-[#ffb4ab]/10 backdrop-blur-[20px] rounded-lg border border-[#ffb4ab]/50 relative z-10">
                                    <div className="flex items-center gap-2">
                                        <span className="w-3 h-3 rounded-full bg-[#ffb4ab] animate-pulse shadow-[0_0_12px_rgba(255,180,171,0.6)]"></span>
                                        <span className="text-[#ffb4ab] font-bold tracking-wider">HIGH RISK</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="mx-auto mt-auto flex w-full max-w-[1280px] flex-col items-center justify-between border-t border-white/5 bg-transparent px-4 py-8 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] text-[#00dbe9] md:flex-row md:px-12">
                <p className="mb-4 text-[#b9cacb] md:mb-0">&copy; 2024 Zamaron Protocol. All rights reserved.</p>
                <ul className="flex flex-wrap justify-center gap-6">
                    {['Terms of Service', 'Privacy Policy', 'Documentation', 'Community'].map((item) => (
                        <li key={item}><a className="text-[#849495] opacity-80 transition-all hover:text-[#00dbe9] hover:opacity-100" href="#">{item}</a></li>
                    ))}
                </ul>
            </footer>
        </div>
    );
};

export default Detector;
