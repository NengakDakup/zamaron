import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const Scanpage = ({ embedded = false }) => {
    const [scanMode, setScanMode] = useState('standard');
    const [isScanning, setIsScanning] = useState(false);
    const [targetInput, setTargetInput] = useState('');
    const scanTimeoutRef = useRef(null);

    useEffect(() => () => {
        window.clearTimeout(scanTimeoutRef.current);
    }, []);

    const handleScan = () => {
        if (!isScanning) {
            setIsScanning(true);
            scanTimeoutRef.current = window.setTimeout(() => {
                setIsScanning(false);
                setTargetInput('');
            }, 3000);
        }
    };

    return (
        <div className={`bg-[#10131a] text-[#e1e2eb] font-['Geist'] text-[16px] leading-[24px] flex flex-col relative overflow-x-hidden selection:bg-[#00f0ff]/30 selection:text-[#00f0ff] antialiased bg-neural ${embedded ? 'min-h-screen md:h-[calc(100vh-4rem)] md:min-h-0 md:overflow-hidden' : 'min-h-screen'}`}>

            {/* SideNavBar (Desktop) */}
            {!embedded && <nav className="hidden md:flex flex-col h-full py-[8px] bg-[#10131a]/50 backdrop-blur-[40px] fixed left-0 top-0 w-64 border-r border-white/5 shadow-2xl z-50">
                <div className="px-4 py-6">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00f0ff] to-[#b600f8] flex items-center justify-center text-[#10131a] font-bold font-['Sora'] text-[24px]">Z</div>
                        <div>
                            <h1 className="font-['Sora'] text-[24px] leading-[32px] font-semibold text-[#dbfcff] tracking-tight">Zamaron OS</h1>
                            <p className="font-['JetBrains_Mono'] text-[10px] leading-[20px] tracking-[0.05em] font-medium text-[#00dbe9] uppercase">Verified Protocol</p>
                        </div>
                    </div>

                    <button className="w-full glass-panel py-3 px-4 rounded-lg flex items-center justify-center gap-2 text-[#00f0ff] hover:bg-white/10 transition-all mb-8 font-['JetBrains_Mono'] text-[14px] leading-[20px] tracking-[0.05em] font-medium border border-[#00f0ff]/30 hover:border-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.1)] hover:shadow-[0_0_25px_rgba(0,240,255,0.2)]">
                        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>document_scanner</span>
                        System Scan
                    </button>

                    <ul className="space-y-2">
                        <li>
                            <Link className="flex items-center gap-3 text-[#b9cacb]/70 px-4 py-3 rounded-lg hover:bg-white/5 hover:text-white transition-all font-['JetBrains_Mono'] text-[14px] font-medium tracking-[0.05em]" to="/dashboard">
                                <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>dashboard</span>
                                Dashboard
                            </Link>
                        </li>
                        <li>
                            <Link className="flex items-center gap-3 bg-[#00f0ff]/10 text-[#dbfcff] border-l-4 border-[#00f0ff] px-4 py-3 rounded-lg font-['JetBrains_Mono'] text-[14px] font-medium tracking-[0.05em] transform translate-x-1 transition-all shadow-[inset_0_0_20px_rgba(0,240,255,0.05)]" to="/scan">
                                <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>security</span>
                                Scanners Hub
                            </Link>
                        </li>
                        <li>
                            <Link className="flex items-center gap-3 text-[#b9cacb]/70 px-4 py-3 rounded-lg hover:bg-white/5 hover:text-white transition-all font-['JetBrains_Mono'] text-[14px] font-medium tracking-[0.05em]" to="/billing">
                                <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>account_balance_wallet</span>
                                Ledger
                            </Link>
                        </li>
                        <li>
                            <Link className="flex items-center gap-3 text-[#b9cacb]/70 px-4 py-3 rounded-lg hover:bg-white/5 hover:text-white transition-all font-['JetBrains_Mono'] text-[14px] font-medium tracking-[0.05em]" to="/account-registry">
                                <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>lock</span>
                                Vault
                            </Link>
                        </li>
                        <li>
                            <Link className="flex items-center gap-3 text-[#b9cacb]/70 px-4 py-3 rounded-lg hover:bg-white/5 hover:text-white transition-all font-['JetBrains_Mono'] text-[14px] font-medium tracking-[0.05em]" to="/profile">
                                <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>settings</span>
                                Settings
                            </Link>
                        </li>
                    </ul>
                </div>

                <div className="mt-auto px-4 py-6 border-t border-white/5">
                    <ul className="space-y-2">
                        <li>
                            <Link className="flex items-center gap-3 text-[#b9cacb]/70 px-4 py-2 rounded-lg hover:bg-white/5 hover:text-white transition-all font-['JetBrains_Mono'] text-[12px] font-medium tracking-[0.05em]" to="/support">
                                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>help</span>
                                Help
                            </Link>
                        </li>
                        <li>
                            <Link className="flex items-center gap-3 text-[#b9cacb]/70 px-4 py-2 rounded-lg hover:bg-white/5 hover:text-white transition-all font-['JetBrains_Mono'] text-[12px] font-medium tracking-[0.05em]" to="/login">
                                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>logout</span>
                                Logout
                            </Link>
                        </li>
                    </ul>
                </div>
            </nav>}

            {/* TopNavBar (Mobile) */}
            {!embedded && <nav className="md:hidden fixed top-0 w-full bg-[#10131a]/50 backdrop-blur-[20px] border-b border-white/5 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] z-50 flex justify-between items-center px-[16px] py-4">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00f0ff] to-[#b600f8] flex items-center justify-center text-[#10131a] font-bold text-sm">Z</div>
                    <span className="font-['Sora'] text-[18px] font-bold text-[#dbfcff] tracking-tighter">Zamaron</span>
                </div>
                <div className="flex items-center gap-4">
                    <button className="text-[#00f0ff] font-['JetBrains_Mono'] text-[12px] font-medium tracking-[0.05em] border border-[#00f0ff]/30 px-3 py-1.5 rounded bg-[#00f0ff]/10">Connect</button>
                    <span className="material-symbols-outlined text-[#e1e2eb]">menu</span>
                </div>
            </nav>}

            {/* Main Content Canvas */}
            <main className={`flex-1 w-full flex flex-col relative z-10 ${embedded ? 'md:min-h-0 md:overflow-hidden' : 'min-h-screen pt-20 md:ml-64 md:w-[calc(100%-16rem)] md:pt-0'}`}>
                <div className="px-4 py-6 md:px-8 md:py-5 max-w-[1280px] mx-auto w-full flex-1 flex flex-col md:min-h-0">

                    {/* Header Section */}
                    <header className="mb-5">
                        <p className="font-['Geist'] text-base leading-6 text-[#b9cacb] max-w-3xl">Initiate comprehensive security audits for smart contracts, dApps, or raw bytecode. Zamaron's neural engine analyzes vulnerabilities in real-time.</p>
                    </header>

                    {/* Main Input Area (Bento Grid) */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">

                        {/* Scanner Input Card */}
                        <div className="lg:col-span-8 glass-panel rounded-2xl p-5 flex flex-col justify-center relative overflow-hidden">
                            {isScanning && <div className="scan-line-overlay"></div>}

                            <div className="flex justify-between items-center mb-4 relative z-10">
                                <div className="flex items-center gap-2 text-[#00f0ff]">
                                    <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>policy</span>
                                    <span className="font-['JetBrains_Mono'] text-[14px] font-medium tracking-[0.05em] uppercase">Target Vector</span>
                                </div>
                                <div className="flex bg-[#32353c]/50 backdrop-blur-md border border-white/5 rounded-lg p-1">
                                    <button
                                        onClick={() => setScanMode('standard')}
                                        className={`px-4 py-1.5 rounded-md font-['JetBrains_Mono'] text-[12px] font-medium tracking-[0.05em] transition-all ${scanMode === 'standard' ? 'bg-white/10 text-[#dbfcff] shadow-sm' : 'text-[#b9cacb] hover:text-white'}`}
                                    >
                                        Standard Scan
                                    </button>
                                    <button
                                        onClick={() => setScanMode('deep')}
                                        className={`px-4 py-1.5 rounded-md font-['JetBrains_Mono'] text-[12px] font-medium tracking-[0.05em] transition-all ${scanMode === 'deep' ? 'bg-white/10 text-[#dbfcff] shadow-sm' : 'text-[#b9cacb] hover:text-white'}`}
                                    >
                                        Deep Audit
                                    </button>
                                </div>
                            </div>

                            <div className="relative mb-4 group z-10">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <span className="material-symbols-outlined text-[#b9cacb] group-focus-within:text-[#00f0ff] transition-colors" style={{ fontSize: '24px' }}>search</span>
                                </div>
                                <input
                                    className="glass-input w-full bg-black/40 border border-white/10 text-[#e1e2eb] font-['JetBrains_Mono'] text-[16px] font-medium tracking-[0.05em] rounded-xl pl-12 pr-4 py-3.5 focus:outline-none focus:ring-0 placeholder-[#b9cacb]/50 transition-all shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]"
                                    placeholder={scanMode === 'deep' ? "Upload ABI or Paste Contract Address" : "Paste Contract Address (0x...) or URL"}
                                    type="text"
                                    value={targetInput}
                                    onChange={(e) => setTargetInput(e.target.value)}
                                />
                                <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                                    <button className="text-[#b9cacb] hover:text-[#dbfcff] transition-colors" title="Paste from clipboard">
                                        <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>content_paste</span>
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 relative z-10">
                                <p className="font-['JetBrains_Mono'] text-[12px] font-medium tracking-[0.05em] text-[#b9cacb] flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[#00dbe9]" style={{ fontSize: '16px' }}>info</span>
                                    Supports EVM chains, Solana, and Cosmos networks.
                                </p>
                                <button
                                    onClick={handleScan}
                                    className={`w-full sm:w-auto font-['Sora'] text-[16px] leading-[24px] font-semibold px-8 py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group ${isScanning
                                        ? 'bg-[#b600f8] text-white shadow-[0_0_20px_rgba(182,0,248,0.4)]'
                                        : 'bg-[#00f0ff] hover:bg-[#dbfcff] text-[#006970] shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(0,240,255,0.6)]'
                                        }`}
                                >
                                    {isScanning ? (
                                        <>
                                            <span className="material-symbols-outlined animate-spin" style={{ fontSize: '24px' }}>sync</span>
                                            Analyzing...
                                        </>
                                    ) : (
                                        <>
                                            <span className="material-symbols-outlined group-hover:scale-110 transition-transform" style={{ fontSize: '24px' }}>bolt</span>
                                            Initialize Scan
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Environment Status Card */}
                        <div className="lg:col-span-4 glass-panel rounded-2xl p-5 flex flex-col relative z-10">
                            <h3 className="font-['JetBrains_Mono'] text-[14px] font-medium tracking-[0.05em] text-[#00dbe9] mb-3 flex items-center gap-2">
                                <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>dns</span>
                                Node Status
                            </h3>
                            <div className="space-y-2 flex-1">
                                <div className="flex justify-between items-center px-3 py-2 rounded-lg bg-black/20 border border-white/5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-[#00f0ff] glow-dot"></div>
                                        <span className="font-['Geist'] text-[16px] text-[#e1e2eb]">Neural Engine</span>
                                    </div>
                                    <span className="font-['JetBrains_Mono'] text-[12px] font-medium tracking-[0.05em] text-[#00f0ff]">Online</span>
                                </div>
                                <div className="flex justify-between items-center px-3 py-2 rounded-lg bg-black/20 border border-white/5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-[#00f0ff] glow-dot"></div>
                                        <span className="font-['Geist'] text-[16px] text-[#e1e2eb]">EVM RPC Nodes</span>
                                    </div>
                                    <span className="font-['JetBrains_Mono'] text-[12px] font-medium tracking-[0.05em] text-[#00f0ff]">12ms</span>
                                </div>
                                <div className="flex justify-between items-center px-3 py-2 rounded-lg bg-black/20 border border-white/5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-[#b600f8] glow-dot"></div>
                                        <span className="font-['Geist'] text-[16px] text-[#e1e2eb]">Solana Validator</span>
                                    </div>
                                    <span className="font-['JetBrains_Mono'] text-[12px] font-medium tracking-[0.05em] text-[#b600f8]">Syncing</span>
                                </div>
                            </div>
                            <div className="mt-3 pt-3 border-t border-white/5 flex justify-between items-center text-[#b9cacb] font-['JetBrains_Mono'] text-[10px] font-medium tracking-[0.05em] uppercase">
                                <span>Global Threat Level:</span>
                                <span className="text-[#ffb1c3] bg-[#ffb1c3]/10 px-2 py-1 rounded border border-[#ffb1c3]/30 shadow-[0_0_10px_rgba(255,177,195,0.2)]">Elevated</span>
                            </div>
                        </div>
                    </div>

                    {/* Recent Streams Section */}
                    <div className="glass-panel rounded-2xl flex-1 flex flex-col overflow-hidden relative z-10">
                        <div className="px-6 py-2 border-b border-white/5 flex justify-between items-center bg-black/20">
                            <h3 className="font-['Sora'] text-[18px] leading-[28px] font-semibold text-[#e1e2eb] flex items-center gap-2">
                                <span className="material-symbols-outlined text-[#00dbe9]" style={{ fontSize: '24px' }}>history</span>
                                Recent Analysis Streams
                            </h3>
                            <button className="font-['JetBrains_Mono'] text-[12px] font-medium tracking-[0.05em] text-[#00f0ff] hover:underline">View Ledger</button>
                        </div>

                        <div className="flex-1 overflow-hidden">
                            <div className="min-w-[600px]">
                                {/* List Header */}
                                <div className="grid grid-cols-12 gap-4 px-6 py-2 border-b border-white/5 font-['JetBrains_Mono'] text-[12px] font-medium tracking-[0.05em] text-[#b9cacb]/70 uppercase bg-black/10">
                                    <div className="col-span-5">Target</div>
                                    <div className="col-span-2">Type</div>
                                    <div className="col-span-3">Timestamp</div>
                                    <div className="col-span-2 text-right">Status</div>
                                </div>

                                {/* Stream Items */}
                                <div className="flex flex-col font-['JetBrains_Mono'] text-[14px] font-medium tracking-[0.05em]">

                                    {/* Safe Item */}
                                    <div className="grid grid-cols-12 gap-4 px-6 py-0.5 data-stream-item hover:bg-white/5 transition-colors items-center group cursor-pointer border-white/5">
                                        <div className="col-span-5 flex items-center gap-3 truncate">
                                            <div className="w-8 h-8 rounded-lg bg-black/40 flex items-center justify-center border border-white/5 group-hover:border-[#00f0ff]/50 transition-colors shadow-inner">
                                                <img alt="Token Logo" className="w-5 h-5 rounded-full opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTGbGEXA9P7QtUekoyPFshWvCFI5-ZealwMLh1e-CdYAlvmMScvGEiR2u3Gra7wKpTLBTkfEcErRXNIW24LqiGcNU_aql8P6bP_VkMWEEWJcAn3s_1CLGZ-_dZ80NfOPC-vliOq-_Iw20nT_82n6flF__MVJ4EBSdUPtl89pKx2DaE8SAWPp-CJ5SWxKnYTY-ouHJ5lKdPgx3RA9uxO6CoYNsoHr385htAnoxPPL3rK0inJ_JzVYLHCgwRoQIKNtnpVE6MowX34M-C" />
                                            </div>
                                            <span className="text-[#dbfcff] truncate">0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D</span>
                                        </div>
                                        <div className="col-span-2 text-[#b9cacb]">Router</div>
                                        <div className="col-span-3 text-[#b9cacb]/60 text-[12px]">2 mins ago</div>
                                        <div className="col-span-2 flex justify-end">
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-[#00f0ff] text-[12px] shadow-[0_0_10px_rgba(0,240,255,0.1)]">
                                                <div className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] glow-dot"></div>
                                                Verified Safe
                                            </span>
                                        </div>
                                    </div>

                                    {/* High Risk Item */}
                                    <div className="grid grid-cols-12 gap-4 px-6 py-0.5 data-stream-item hover:bg-white/5 transition-colors items-center group cursor-pointer border-white/5">
                                        <div className="col-span-5 flex items-center gap-3 truncate">
                                            <div className="w-8 h-8 rounded-lg bg-black/40 flex items-center justify-center border border-white/5 group-hover:border-[#ffb1c3]/50 transition-colors shadow-inner">
                                                <span className="material-symbols-outlined text-[#ffb1c3]" style={{ fontSize: '18px' }}>warning</span>
                                            </div>
                                            <span className="text-[#e1e2eb] truncate">https://claim-airdrop-zamaron.io/verify</span>
                                        </div>
                                        <div className="col-span-2 text-[#b9cacb]">Phishing URL</div>
                                        <div className="col-span-3 text-[#b9cacb]/60 text-[12px]">15 mins ago</div>
                                        <div className="col-span-2 flex justify-end">
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#ffb1c3]/10 border border-[#ffb1c3]/30 text-[#ffb1c3] text-[12px] shadow-[0_0_10px_rgba(255,177,195,0.1)]">
                                                <div className="w-1.5 h-1.5 rounded-full bg-[#ffb1c3] glow-dot"></div>
                                                Critical Risk
                                            </span>
                                        </div>
                                    </div>

                                    {/* Processing Item */}
                                    <div className="grid grid-cols-12 gap-4 px-6 py-0.5 data-stream-item hover:bg-white/5 transition-colors items-center group cursor-pointer border-white/5">
                                        <div className="col-span-5 flex items-center gap-3 truncate">
                                            <div className="w-8 h-8 rounded-lg bg-black/40 flex items-center justify-center border border-white/5 group-hover:border-[#b600f8]/50 transition-colors shadow-inner">
                                                <span className="material-symbols-outlined text-[#b600f8] animate-spin" style={{ fontSize: '18px' }}>data_usage</span>
                                            </div>
                                            <span className="text-[#e1e2eb] truncate">0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984</span>
                                        </div>
                                        <div className="col-span-2 text-[#b9cacb]">Deep Audit</div>
                                        <div className="col-span-3 text-[#b9cacb]/60 text-[12px]">Just now</div>
                                        <div className="col-span-2 flex justify-end">
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#b600f8]/10 border border-[#b600f8]/30 text-[#f8d8ff] text-[12px] shadow-[0_0_10px_rgba(182,0,248,0.1)]">
                                                <div className="w-1.5 h-1.5 rounded-full bg-[#b600f8] glow-dot animate-pulse"></div>
                                                Analyzing
                                            </span>
                                        </div>
                                    </div>

                                    {/* Safe Item */}
                                    <div className="grid grid-cols-12 gap-4 px-6 py-0.5 data-stream-item hover:bg-white/5 transition-colors items-center group cursor-pointer border-white/5">
                                        <div className="col-span-5 flex items-center gap-3 truncate">
                                            <div className="w-8 h-8 rounded-lg bg-black/40 flex items-center justify-center border border-white/5 group-hover:border-[#00f0ff]/50 transition-colors shadow-inner">
                                                <span className="material-symbols-outlined text-[#e1e2eb]" style={{ fontSize: '18px' }}>description</span>
                                            </div>
                                            <span className="text-[#dbfcff] truncate">0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE</span>
                                        </div>
                                        <div className="col-span-2 text-[#b9cacb]">Token</div>
                                        <div className="col-span-3 text-[#b9cacb]/60 text-[12px]">1 hr ago</div>
                                        <div className="col-span-2 flex justify-end">
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-[#00f0ff] text-[12px] shadow-[0_0_10px_rgba(0,240,255,0.1)]">
                                                <div className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] glow-dot"></div>
                                                Verified Safe
                                            </span>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <footer className="mx-auto mt-auto flex w-full max-w-[1280px] flex-col items-center justify-between border-t border-white/5 bg-transparent px-4 py-8 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] text-[#00dbe9] md:flex-row md:px-12 z-20">
                    <p className="mb-4 text-[#b9cacb] md:mb-0">&copy; 2024 Zamaron Protocol. All rights reserved.</p>
                    <ul className="flex flex-wrap justify-center gap-6">
                        {['Terms of Service', 'Privacy Policy', 'Documentation', 'Community'].map((item) => (
                            <li key={item}><a className="text-[#849495] opacity-80 transition-all hover:text-[#00dbe9] hover:opacity-100" href="#">{item}</a></li>
                        ))}
                    </ul>
                </footer>
            </main>
        </div>
    );
};

export default Scanpage;
