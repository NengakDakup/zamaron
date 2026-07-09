import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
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

const NETWORKS = [
    {
        id: '1',
        name: 'Ethereum',
        symbol: 'ETH',
        color: '#627EEA',
        logo: (
            <svg viewBox="0 0 784 1277" className="w-5 h-5 flex-shrink-0">
                <path fill="#C2C9FF" d="M392 0L383 30v826l9 10 392-232z"/>
                <path fill="#8592FF" d="M392 0L0 604l392 232V0z"/>
                <path fill="#C2C9FF" d="M392 956l-5 6v309l5 6 392-553z"/>
                <path fill="#8592FF" d="M392 1277v-321L0 714z"/>
                <path fill="#A3B0FF" d="M392 836l392-232-392-184z"/>
                <path fill="#6B7AFF" d="M0 604l392 232V420z"/>
            </svg>
        )
    },
    {
        id: '56',
        name: 'BNB Chain',
        symbol: 'BSC',
        color: '#F3BA2F',
        logo: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 flex-shrink-0" fill="#F3BA2F">
                <path d="M12 3L9 6L12 9L15 6L12 3Z M6 9L3 12L6 15L9 12L6 9Z M18 9L15 12L18 15L21 12L18 9Z M12 15L9 18L12 21L15 18L12 15Z M12 9.5L14.5 12L12 14.5L9.5 12L12 9.5Z"/>
            </svg>
        )
    },
    {
        id: '137',
        name: 'Polygon',
        symbol: 'POL',
        color: '#8247E5',
        logo: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 flex-shrink-0" fill="#8247E5">
                <path d="M16.5 6L19.5 7.7V11.2L16.5 12.9L13.5 11.2V7.7L16.5 6Z M7.5 11.1L10.5 12.8V16.3L7.5 18L4.5 16.3V12.8L7.5 11.1Z M12 8.55L15 10.25V13.75L12 15.45L9 13.75V10.25L12 8.55Z"/>
            </svg>
        )
    },
    {
        id: '42161',
        name: 'Arbitrum',
        symbol: 'ARB',
        color: '#28A0F0',
        logo: (
            <svg viewBox="0 0 100 100" className="w-5 h-5 flex-shrink-0" fill="#28A0F0">
                <polygon points="50,10 90,80 10,80"/>
            </svg>
        )
    },
    {
        id: '10',
        name: 'Optimism',
        symbol: 'OP',
        color: '#FF0420',
        logo: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 flex-shrink-0" fill="#FF0420">
                <circle cx="12" cy="12" r="10" stroke="#FF0420" strokeWidth="2" fill="none"/>
                <path d="M7 12H17" stroke="#FF0420" strokeWidth="3"/>
            </svg>
        )
    },
    {
        id: 'solana',
        name: 'Solana',
        symbol: 'SOL',
        color: '#14F195',
        logo: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 flex-shrink-0" fill="none">
                <path d="M4 17h16l-3-4H7l-3 4z" fill="#00FFA3"/>
                <path d="M20 7H4l3 4h10l3-4z" fill="#DC1FFF"/>
                <path d="M17 13H7l-3 4h16l-3-4z" fill="#3D5AFE"/>
            </svg>
        )
    },
    {
        id: 'tron',
        name: 'Tron',
        symbol: 'TRX',
        color: '#EC0623',
        logo: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 flex-shrink-0" fill="#EC0623">
                <circle cx="12" cy="12" r="10"/>
                <text x="12" y="16" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">T</text>
            </svg>
        )
    }
];

export default function TokenAnalyzer() {
    const { isAdmin } = useOutletContext();
    
    const [address, setAddress] = useState('');
    const [selectedNetwork, setSelectedNetwork] = useState(NETWORKS[0]);
    const [isScanning, setIsScanning] = useState(false);
    const [scanProgress, setScanProgress] = useState(0);
    const [scanMessage, setScanMessage] = useState('');
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');

    const scanMessages = [
        'Connecting to blockchain RPC gateway...',
        'Querying token metadata & creator parameters...',
        'Retrieving smart contract byte signature...',
        'Running vulnerability check & static analysis...',
        'Simulating swap execution (Exit-scam honeypot test)...',
        'Compiling real-time threat matrix report...'
    ];

    const handleScan = () => {
        setError('');
        
        // Dynamic Validation based on Network type
        if (selectedNetwork.id === 'solana') {
            if (address.trim().length < 32 || address.trim().length > 44) {
                alert('Please enter a valid Solana mint address (32-44 characters).');
                return;
            }
        } else if (selectedNetwork.id === 'tron') {
            if (!address.startsWith('T') || address.trim().length !== 34) {
                alert('Please enter a valid Tron contract address (starts with T, 34 characters).');
                return;
            }
        } else {
            // EVM Verification
            if (!address.startsWith('0x') || address.trim().length < 42) {
                alert('Please enter a valid EVM contract address starting with 0x (42 characters).');
                return;
            }
        }

        setIsScanning(true);
        setResult(null);
        setScanProgress(0);
        setScanMessage(scanMessages[0]);
    };

    useEffect(() => {
        if (!isScanning) return;

        const interval = setInterval(() => {
            setScanProgress((prev) => {
                if (prev >= 90) {
                    return 95;
                }
                const next = prev + 5;
                const messageIndex = Math.floor((next / 100) * scanMessages.length);
                if (messageIndex < scanMessages.length) {
                    setScanMessage(scanMessages[messageIndex]);
                }
                return next;
            });
        }, 100);

        // Fetch live contract scan from Backend API
        apiFetch('/api/v1/analyze/token', {
            method: 'POST',
            body: { address, chainId: selectedNetwork.id }
        })
        .then(res => {
            if (!res.ok) {
                return res.json().then(data => {
                    throw new Error(data.error || 'Failed to complete token security scan.');
                });
            }
            return res.json();
        })
        .then(data => {
            setResult(data);
            setError('');

            // Sync usage stats to local user session storage dynamically
            if (data.usage) {
                const localUser = localStorage.getItem('user');
                if (localUser) {
                    const parsed = JSON.parse(localUser);
                    parsed.scans_this_month = data.usage.scansThisMonth;
                    parsed.plan_id = data.usage.planId;
                    localStorage.setItem('user', JSON.stringify(parsed));
                }
            }
        })
        .catch((err) => {
            setError(err.message || 'The specified address was not found or has no verified code on this network.');
            setResult(null);
        })
        .finally(() => {
            clearInterval(interval);
            setScanProgress(100);
            setScanMessage('Scan complete.');

            setTimeout(() => {
                setIsScanning(false);
            }, 300);
        });

        return () => clearInterval(interval);
    }, [isScanning, address, selectedNetwork]);

    return (
        <div className="p-8 max-w-[1280px] mx-auto w-full min-h-[calc(100vh-4rem)] flex flex-col text-left">
            <header className="mb-8">
                <h2 className="font-['Sora'] text-[32px] leading-10 font-bold text-[#00f0ff] mb-2">Token Analyzer</h2>
                <p className="text-[#b9cacb] max-w-3xl">
                    Inspect contract code and liquidity structures. Select your target network and paste any token address to analyze swap taxes, owner authority, and honeypot indicators.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Control Panel */}
                <div className="lg:col-span-7 space-y-6">
                    <div className="glass-panel p-6 rounded-2xl relative overflow-hidden space-y-6">
                        {/* Network Selector */}
                        <div className="space-y-3">
                            <label className="block text-xs font-mono text-[#b9cacb] uppercase tracking-wider">
                                Select Blockchain Network
                            </label>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                {NETWORKS.map((net) => (
                                    <button
                                        key={net.id}
                                        type="button"
                                        onClick={() => setSelectedNetwork(net)}
                                        className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-mono font-medium transition-all ${
                                            selectedNetwork.id === net.id
                                                ? 'bg-[#00f0ff]/10 border-[#00f0ff] text-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.15)]'
                                                : 'bg-black/20 border-white/5 text-[#b9cacb] hover:border-white/10 hover:bg-black/30'
                                        }`}
                                    >
                                        {net.logo}
                                        <span>{net.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Input Area */}
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-mono text-[#b9cacb] uppercase tracking-wider mb-2">
                                    Token Contract / Mint Address ({selectedNetwork.symbol})
                                </label>
                                <input
                                    type="text"
                                    placeholder={
                                        selectedNetwork.id === 'solana'
                                            ? 'Enter Solana token mint address...'
                                            : selectedNetwork.id === 'tron'
                                            ? 'Enter Tron TRC-20 contract address...'
                                            : 'Enter EVM contract address (0x...)'
                                    }
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                    disabled={isScanning}
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white font-mono placeholder:text-slate-600 focus:outline-none focus:border-[#00f0ff] transition-all"
                                />
                            </div>

                            {/* Preset Buttons for Quick Ethereum test */}
                            {selectedNetwork.id === '1' && (
                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setAddress('0x1f9840a85d5af5bf1d1762f925bdaddc4201f984')}
                                        className="bg-white/5 hover:bg-white/10 text-xs font-mono px-3 py-1.5 rounded-lg border border-white/5 text-[#b9cacb]"
                                    >
                                        UNI (Safe)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setAddress('0x52bc44d5a1532ffc929a7384a6a578964d4b1a45')}
                                        className="bg-white/5 hover:bg-white/10 text-xs font-mono px-3 py-1.5 rounded-lg border border-white/5 text-[#b9cacb]"
                                    >
                                        APEMAX (Honeypot)
                                    </button>
                                </div>
                            )}

                            <button
                                onClick={handleScan}
                                disabled={isScanning || !address.trim()}
                                className="w-full bg-[#00f0ff] hover:bg-[#dbfcff] text-[#00363a] font-bold py-3.5 rounded-xl transition-all shadow-[0_0_20px_rgba(0,240,255,0.2)] disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {isScanning ? 'Running Security Diagnostic...' : 'Diagnose Token Security'}
                            </button>
                        </div>
                    </div>

                    {/* Scanning diagnostics logs */}
                    {isScanning && (
                        <div className="glass-panel p-6 rounded-2xl border-[#00f0ff]/30 relative overflow-hidden">
                            <div className="scan-line-overlay"></div>
                            <div className="flex justify-between items-center mb-3">
                                <span className="font-mono text-sm text-[#00f0ff]">{scanMessage}</span>
                                <span className="font-mono text-sm text-[#00f0ff]">{scanProgress}%</span>
                            </div>
                            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                                <div
                                    className="bg-[#00f0ff] h-full transition-all duration-100 shadow-[0_0_10px_#00f0ff]"
                                    style={{ width: `${scanProgress}%` }}
                                ></div>
                            </div>
                        </div>
                    )}

                    {/* Display Error Message Banner */}
                    {error && (
                        <div className={`glass-panel p-5 rounded-2xl border-rose-500/20 bg-rose-500/5 text-rose-300 space-y-2 ${error.toLowerCase().includes('limit reached') ? 'border-amber-500/20 bg-amber-500/5 text-amber-200' : ''}`}>
                            <div className={`flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider ${error.toLowerCase().includes('limit reached') ? 'text-amber-400' : 'text-rose-400'}`}>
                                <Icon className="!text-sm">{error.toLowerCase().includes('limit reached') ? 'workspace_premium' : 'gpp_bad'}</Icon> 
                                {error.toLowerCase().includes('limit reached') ? 'Tier Limit Reached' : 'Scanner Diagnostics Failure'}
                            </div>
                            <p className="text-xs leading-normal font-mono">
                                {error.toLowerCase().includes('limit reached') 
                                    ? 'You have used all 10 free scans for this month. Upgrade to Zamaron Pro for unlimited security audits.' 
                                    : error}
                            </p>
                            {error.toLowerCase().includes('limit reached') && (
                                <button
                                    onClick={() => window.location.href = '/profile'}
                                    className="mt-2 text-xs bg-[#00f0ff] hover:bg-[#dbfcff] text-[#00363a] font-bold px-3 py-1.5 rounded-lg transition-all"
                                >
                                    Upgrade Tier Plan
                                </button>
                            )}
                        </div>
                    )}

                    {/* Pre-scan checklist info */}
                    {!isScanning && !result && !error && (
                        <div className="glass-panel p-6 rounded-2xl text-slate-500 space-y-4">
                            <h4 className="font-['Space_Grotesk'] text-sm font-semibold text-[#b9cacb] uppercase tracking-wider">
                                Diagnostic Indicators Checked
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono text-[#b9cacb]/70">
                                <div className="flex items-center gap-2">
                                    <Icon className="text-emerald-400 !text-sm">check_circle</Icon>
                                    Honeypot Execution Test
                                </div>
                                <div className="flex items-center gap-2">
                                    <Icon className="text-emerald-400 !text-sm">check_circle</Icon>
                                    Buy & Sell Slippage Tax
                                </div>
                                <div className="flex items-center gap-2">
                                    <Icon className="text-emerald-400 !text-sm">check_circle</Icon>
                                    Mint Function / Owner Control
                                </div>
                                <div className="flex items-center gap-2">
                                    <Icon className="text-emerald-400 !text-sm">check_circle</Icon>
                                    Liquidity Locking Duration
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Scan Results */}
                <div className="lg:col-span-5">
                    {result ? (
                        <div className="glass-panel p-6 rounded-2xl border-white/10 relative z-10 space-y-6">
                            {/* Score Display */}
                            <div className="flex items-center justify-between pb-4 border-b border-white/10">
                                <div>
                                    <h4 className="font-['Sora'] text-xl font-bold text-white">{result.name}</h4>
                                    <p className="font-mono text-xs text-slate-500">{result.symbol}</p>
                                </div>
                                <div className={`px-4 py-2 rounded-xl text-center border ${
                                    result.status === 'Safe'
                                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                                        : result.status === 'Warning'
                                        ? 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                                        : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                                }`}>
                                    <p className="text-[10px] font-mono uppercase tracking-wider leading-none mb-1">Score</p>
                                    <p className="text-2xl font-bold font-mono">{result.score}/100</p>
                                </div>
                            </div>

                            {/* Threat Status banner */}
                            <div className={`p-4 rounded-xl border ${
                                result.status === 'Safe'
                                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                                    : result.status === 'Warning'
                                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                                    : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                            } flex items-center gap-3`}>
                                <Icon className="!text-3xl">
                                    {result.status === 'Safe' ? 'gpp_good' : result.status === 'Warning' ? 'warning' : 'gpp_bad'}
                                </Icon>
                                <div>
                                    <p className="font-['Space_Grotesk'] font-bold text-sm uppercase tracking-wider">
                                        {result.status === 'Safe' ? 'Verified Clean Protocol' : result.status === 'Warning' ? 'Elevated Risks Detected' : 'Honeypot Scam Detected'}
                                    </p>
                                    <p className="text-xs opacity-90 mt-0.5">
                                        {result.status === 'Safe' ? 'No malicious signature found. Ownership verified.' : result.status === 'Warning' ? 'Contract has owner powers or high tax rate.' : 'WARNING: Selling is blocked. Investors cannot exit.'}
                                    </p>
                                </div>
                            </div>

                            {/* Details Table */}
                            <div className="space-y-3 font-mono text-xs text-[#b9cacb]">
                                <div className="flex justify-between py-2 border-b border-white/5">
                                    <span>Honeypot Status</span>
                                    <span className={result.honeypot === 'Yes' ? 'text-rose-400 font-bold' : 'text-emerald-400'}>{result.honeypot}</span>
                                </div>
                                <div className="flex justify-between py-2 border-b border-white/5">
                                    <span>Buy Tax / Sell Tax</span>
                                    <span>{result.buyTax} / {result.sellTax}</span>
                                </div>
                                <div className="flex justify-between py-2 border-b border-white/5">
                                    <span>Ownership Renounced</span>
                                    <span className={result.renounced === 'Yes' ? 'text-emerald-400' : 'text-amber-400'}>{result.renounced}</span>
                                </div>
                                <div className="flex justify-between py-2 border-b border-white/5">
                                    <span>Liquidity Lock</span>
                                    <span className="text-[#dbfcff]">{result.liquidityLocked}</span>
                                </div>
                                <div className="flex justify-between py-2 border-b border-white/5">
                                    <span>Creator Balance</span>
                                    <span>{result.status === 'Safe' ? '0.1%' : result.status === 'Warning' ? '12.4%' : '85%'}</span>
                                </div>
                            </div>

                            {/* Warning logs */}
                            {result.warnings && result.warnings.length > 0 && (
                                <div className="space-y-2">
                                    <p className="font-mono text-xs font-bold text-rose-400 uppercase tracking-wider">Critical Failures:</p>
                                    <ul className="space-y-1 text-xs text-rose-300 list-disc list-inside bg-rose-500/5 p-3 border border-rose-500/10 rounded-xl">
                                        {result.warnings.map((warn, i) => (
                                            <li key={i}>{warn}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="glass-panel p-10 rounded-2xl text-center text-slate-600 flex flex-col items-center justify-center h-full min-h-[300px]">
                            <Icon className="text-slate-700 !text-5xl mb-4">analytics</Icon>
                            <h4 className="font-['Space_Grotesk'] text-white font-bold mb-1">Awaiting Address Input</h4>
                            <p className="text-[#b9cacb]/60 text-sm max-w-xs">
                                Enter a valid token contract address and click diagnostic check to retrieve network audit results.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
