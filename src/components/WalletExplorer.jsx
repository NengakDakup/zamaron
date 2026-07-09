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

export default function WalletExplorer() {
    const [walletAddress, setWalletAddress] = useState('');
    const [selectedNetwork, setSelectedNetwork] = useState(NETWORKS[0]);
    const [isScanning, setIsScanning] = useState(false);
    const [scanProgress, setScanProgress] = useState(0);
    const [scanMessage, setScanMessage] = useState('');
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');

    const scanMessages = [
        'Connecting to target RPC gateway...',
        'Resolving native coin balances...',
        'Checking smart contract token allocations...',
        'Filtering active token holdings...',
        'Compiling wallet ledger portfolio...'
    ];

    const totalNetWorth = result ? (
        parseFloat(result.nativeUsdValue || '0') + 
        (result.tokens || []).reduce((sum, tok) => sum + parseFloat(tok.usdValue || '0'), 0)
    ).toFixed(2) : '0.00';

    const handleScan = () => {
        setError('');
        const trimmed = walletAddress.trim();

        // Chain address validation rules
        if (selectedNetwork.id === 'solana') {
            if (trimmed.length < 32 || trimmed.length > 44) {
                alert('Please enter a valid Solana public key (typically 32 to 44 characters).');
                return;
            }
        } else if (selectedNetwork.id === 'tron') {
            if (!trimmed.startsWith('T') || trimmed.length !== 34) {
                alert('Please enter a valid TRON address starting with T (34 characters).');
                return;
            }
        } else {
            // EVM validation checks
            if (!trimmed.startsWith('0x') || trimmed.length !== 42) {
                alert('Please enter a valid EVM address starting with 0x (42 characters).');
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
                    return 95; // Cap at 95% until query completes
                }
                const next = prev + 10;
                const messageIndex = Math.floor((next / 100) * scanMessages.length);
                if (messageIndex < scanMessages.length) {
                    setScanMessage(scanMessages[messageIndex]);
                }
                return next;
            });
        }, 120);

        // Query asset records from backend Express service
        apiFetch('/api/v1/analyze/wallet', {
            method: 'POST',
            body: { address: walletAddress, chainId: selectedNetwork.id }
        })
        .then(res => {
            if (!res.ok) {
                return res.json().then(data => {
                    throw new Error(data.error || 'Failed to complete wallet asset scan.');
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
            setError(err.message || 'Unable to scan target wallet assets at this time.');
            setResult(null);
        })
        .finally(() => {
            clearInterval(interval);
            setScanProgress(100);
            setScanMessage('Scan complete.');
            
            // Retain the 100% status for 300ms for visual polish, then hide loading panel
            setTimeout(() => {
                setIsScanning(false);
            }, 300);
        });

        return () => clearInterval(interval);
    }, [isScanning, walletAddress, selectedNetwork]);

    return (
        <div className="p-8 max-w-[1280px] mx-auto w-full min-h-[calc(100vh-4rem)] flex flex-col text-left">
            <header className="mb-8">
                <h2 className="font-['Sora'] text-[32px] leading-10 font-bold text-[#00f0ff] mb-2 font-black">Wallet Explorer</h2>
                <p className="text-[#b9cacb] max-w-3xl">
                    Inspect address portfolio balances across major ledgers in real-time. Enter a wallet key to query native coins and active contract token assets.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Search Form Panel */}
                <div className="lg:col-span-6 space-y-6">
                    <div className="glass-panel p-6 rounded-2xl relative overflow-hidden space-y-6">
                        {/* Network Selector */}
                        <div className="space-y-3">
                            <label className="block text-xs font-mono text-[#b9cacb] uppercase tracking-wider">
                                Select Ledger Network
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
                                    Wallet Public Address ({selectedNetwork.symbol})
                                </label>
                                <input
                                    type="text"
                                    placeholder={
                                        selectedNetwork.id === 'solana'
                                            ? 'Enter Solana Base58 address...'
                                            : selectedNetwork.id === 'tron'
                                            ? 'Enter TRON address starting with T...'
                                            : 'Enter EVM hex address starting with 0x...'
                                    }
                                    value={walletAddress}
                                    onChange={(e) => setWalletAddress(e.target.value)}
                                    disabled={isScanning}
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white font-mono placeholder:text-slate-600 focus:outline-none focus:border-[#00f0ff] transition-all"
                                />
                            </div>

                            <button
                                onClick={handleScan}
                                disabled={isScanning || !walletAddress.trim()}
                                className="w-full bg-[#00f0ff] hover:bg-[#dbfcff] text-[#00363a] font-bold py-3.5 rounded-xl transition-all shadow-[0_0_20px_rgba(0,240,255,0.2)] disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {isScanning ? 'Querying Ledger Assets...' : 'Scan Portfolio Assets'}
                            </button>
                        </div>
                    </div>

                    {/* Progress Bar */}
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

                    {/* Error Banner */}
                    {error && (
                        <div className="glass-panel p-5 rounded-2xl border-rose-500/20 bg-rose-500/5 text-rose-300 space-y-2">
                            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-rose-400">
                                <Icon className="!text-sm">error</Icon> Wallet Query Failure
                            </div>
                            <p className="text-xs leading-normal font-mono">{error}</p>
                        </div>
                    )}
                </div>

                {/* Balance Results Panel */}
                <div className="lg:col-span-6">
                    {result ? (
                        <div className="glass-panel p-6 rounded-2xl border-white/10 relative z-10 space-y-6">
                                {/* Total Portfolio Net Worth */}
                                <div className="pb-4 border-b border-white/10">
                                    <h4 className="font-['Space_Grotesk'] text-xs font-bold text-[#00f0ff] uppercase tracking-wider">Total Portfolio Value</h4>
                                    <div className="flex items-baseline gap-1 mt-2">
                                        <span className="font-['Sora'] text-3xl font-extrabold text-white">
                                            ${parseFloat(totalNetWorth).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                        </span>
                                        <span className="font-mono text-xs text-slate-500 font-bold">USD</span>
                                    </div>
                                </div>

                                {/* Portfolio Header */}
                                <div className="pb-4 border-b border-white/10 flex justify-between items-end">
                                    <div>
                                        <h4 className="font-['Space_Grotesk'] text-xs font-bold text-slate-500 uppercase tracking-wider">Account Balance</h4>
                                        <div className="flex items-baseline gap-2 mt-2">
                                            <span className="font-['Sora'] text-2xl font-extrabold text-white">
                                                {parseFloat(result.nativeBalance).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                                            </span>
                                            <span className="font-mono text-base text-[#00f0ff] font-bold">{result.nativeSymbol}</span>
                                        </div>
                                    </div>
                                    {result.nativeUsdValue && result.nativeUsdValue !== '0.00' && (
                                        <span className="font-mono text-sm text-slate-400 font-bold mb-0.5">
                                            ≈ ${parseFloat(result.nativeUsdValue).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                        </span>
                                    )}
                                </div>

                            {/* Token Assets list */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <h4 className="font-['Space_Grotesk'] text-xs font-bold text-slate-500 uppercase tracking-wider">Allocated Token Assets</h4>
                                    <span className="px-2 py-0.5 bg-white/5 text-[10px] font-mono rounded text-[#b9cacb]">
                                        {result.tokens?.length || 0} Assets Found
                                    </span>
                                </div>

                                {result.tokens && result.tokens.length > 0 ? (
                                    <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                                        {result.tokens.map((tok, idx) => (
                                            <div key={idx} className="flex justify-between items-center p-3.5 bg-black/30 border border-white/5 rounded-xl hover:border-white/10 transition-all">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00f0ff]/10 border border-[#00f0ff]/20 text-[#00f0ff] font-bold text-xs font-mono">
                                                        {tok.symbol.substring(0, 3)}
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-1.5">
                                                            <p className="font-mono text-sm text-white font-bold">{tok.name || tok.symbol}</p>
                                                            <span className="px-1.5 py-0.5 bg-[#00f0ff]/10 text-[#00f0ff] font-mono text-[9px] rounded font-bold uppercase">
                                                                {tok.symbol}
                                                            </span>
                                                        </div>
                                                        <p className="text-[10px] font-mono text-slate-500 truncate max-w-[150px] sm:max-w-[200px] mt-0.5" title={tok.contract}>
                                                            {tok.contract}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right flex flex-col items-end">
                                                    <p className="font-mono text-sm text-[#dbfcff] font-bold">
                                                        {parseFloat(tok.balance).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                                                    </p>
                                                    {tok.usdValue && tok.usdValue !== '0.00' && (
                                                        <p className="text-[11px] font-mono text-[#00f0ff] mt-0.5">
                                                            ≈ ${parseFloat(tok.usdValue).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                        </p>
                                                    )}
                                                    <button
                                                        onClick={() => {
                                                            navigator.clipboard.writeText(tok.contract);
                                                            alert('Contract address copied!');
                                                        }}
                                                        className="text-[10px] font-mono text-slate-500 hover:text-[#00f0ff] transition-all inline-flex items-center gap-1 mt-1"
                                                    >
                                                        <Icon className="!text-[12px]">content_copy</Icon> Copy Address
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="p-8 text-center bg-black/20 border border-dashed border-white/5 rounded-xl text-slate-500 font-mono text-xs">
                                        No supplementary token balances detected in active portfolio.
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="glass-panel p-10 rounded-2xl text-center text-slate-600 flex flex-col items-center justify-center h-full min-h-[300px]">
                            <Icon className="text-slate-700 !text-5xl mb-4">account_balance_wallet</Icon>
                            <h4 className="font-['Space_Grotesk'] text-white font-bold mb-1">Awaiting Address Input</h4>
                            <p className="text-[#b9cacb]/60 text-sm max-w-xs">
                                Enter a valid ledger address and select its network to load active portfolio balances.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
