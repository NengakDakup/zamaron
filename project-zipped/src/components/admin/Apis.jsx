import { useEffect, useState } from 'react';
import AdminHeader from './AdminHeader';

export default function Apis() {
    const [streamLogs, setStreamLogs] = useState([
        { type: '[OK]', text: '0x71C...4e8f CALL: AlchemyMainnet', time: 'T+0.04s', color: 'text-[#00dbe9]' },
        { type: '[OK]', text: '0xA14...9921 GPT-4o Prompt: "Analyze cluster..."', time: 'T+0.82s', color: 'text-[#00dbe9]' },
        { type: '[WARN]', text: '0x000...F2A1 RateLimit Exceeded (Etherscan)', time: 'T+1.22s', color: 'text-[#ffb4ab]' },
        { type: '[OK]', text: 'Node Failover: Switching to Secondary AWS-East', time: 'T+1.45s', color: 'text-[#00dbe9]' }
    ]);

    const [isScrolled, setIsScrolled] = useState(false);
    const handleScroll = (e) => {
        setIsScrolled(e.target.scrollTop > 10);
    };

    // Micro-interaction for data stream simulation
    useEffect(() => {
        const mockPool = [
            { type: '[OK]', text: 'Etherscan API limit reset successful', color: 'text-[#00dbe9]' },
            { type: '[OK]', text: 'New block detected: 19827341', color: 'text-[#00dbe9]' },
            { type: '[INFO]', text: 'Load balancer adjusting weights: Infura +2%', color: 'text-[#ebb2ff]' },
            { type: '[WARN]', text: 'Latency spike in Mumbai node (420ms)', color: 'text-[#ffb4ab]' },
            { type: '[OK]', text: 'Alchemy API key rotating...', color: 'text-[#00dbe9]' }
        ];

        const interval = setInterval(() => {
            const selected = mockPool[Math.floor(Math.random() * mockPool.length)];
            const timeStr = `T+${(Math.random() * 2).toFixed(2)}s`;

            const newLog = {
                type: selected.type,
                text: selected.text,
                color: selected.color,
                time: timeStr
            };

            setStreamLogs(prev => [newLog, ...prev.slice(0, 15)]);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    // Shared utility classes to keep glass hover effects clean and uniform
    const cardHoverStyles = "transition-all duration-300 hover:bg-white/[0.08] hover:border-[#00f0ff]/30 hover:shadow-[0_0_20px_rgba(0,219,233,0.1)]";

    return (
        <div className="flex-1 flex flex-col h-full min-w-0 relative z-10 overflow-hidden text-left select-none">

            {/* TOPNAV HEADER BAR PANEL */}
            <AdminHeader isScrolled={isScrolled} searchPlaceholder="Search API nodes..." />

            {/* WORKSPACE DATA GRID MODULES ROW */}
            < main onScroll={handleScroll} className="flex-1 overflow-y-auto p-12 pt-32 space-y-6 box-border h-full custom-scrollbar" >
                <div className="max-w-[1280px] mx-auto">

                    {/* Page Title Subtitle Header */}
                    <div className="flex justify-between items-end mb-10 w-full">
                        <div>
                            <h1 className="text-[48px] font-bold tracking-tight text-white font-['Sora'] leading-[56px] tracking-[-0.02em]">Node Configuration</h1>
                            <p className="text-[18px] text-[#b9cacb] mt-2 max-w-2xl leading-[28px]">Manage your Web3 infrastructure and generative AI connection protocols through our high-performance glass interface.</p>
                        </div>
                        <button className="bg-[#00dbe9]/20 hover:bg-[#00dbe9]/30 text-[#00dbe9] px-6 py-3 rounded-xl border border-[#00dbe9]/40 font-bold transition-all flex items-center gap-2 text-sm uppercase tracking-wider shrink-0 font-['Sora'] shadow-[0_0_15px_rgba(0,219,233,0.1)]">
                            <span className="material-symbols-outlined text-base">add_circle</span>
                            <span>Provision New Node</span>
                        </button>
                    </div>

                    {/* Core Bento Content Shell Row blocks */}
                    <div className="grid grid-cols-12 gap-6 w-full items-stretch">

                        {/* Box 1: OpenAI Key Manager Pane (Span 8) */}
                        <section className={`col-span-8 backdrop-blur-[20px] bg-white/[0.05] border border-white/10 rounded-3xl p-8 flex flex-col justify-between ${cardHoverStyles}`}>
                            <div>
                                <div className="flex justify-between items-center mb-6">
                                    <div className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-[#00f0ff]">neurology</span>
                                        <h2 className="text-[24px] font-semibold tracking-tight text-white font-['Sora']">OpenAI API Keys</h2>
                                    </div>
                                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#00dbe9]/10 border border-[#00dbe9]/20 font-['JetBrains_Mono'] text-xs font-bold text-[#00dbe9] tracking-wider">
                                        <span className="w-2 h-2 rounded-full bg-[#00dbe9] animate-pulse"></span>
                                        <span>SAFE</span>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {/* Key Unit Alpha Row */}
                                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-white/20 transition-all group">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-[#1d2026] flex items-center justify-center text-[#b9cacb]">
                                                <span className="material-symbols-outlined">key</span>
                                            </div>
                                            <div>
                                                <p className="font-bold text-white text-sm">Production Key Alpha</p>
                                                <p className="font-['JetBrains_Mono'] text-xs text-[#b9cacb]/60 mt-0.5">sk-proj-78...4XqL</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-6">
                                            <div className="text-right">
                                                <p className="text-[10px] font-['JetBrains_Mono'] text-[#b9cacb]/50 uppercase tracking-widest">Usage</p>
                                                <p className="font-['JetBrains_Mono'] text-[#00dbe9] font-bold mt-0.5">$1,240.42</p>
                                            </div>
                                            <button className="p-2 rounded-lg bg-white/5 opacity-0 group-hover:opacity-100 transition-all text-[#b9cacb] hover:text-[#ffb4ab]" title="Revoke Key">
                                                <span className="material-symbols-outlined">delete_forever</span>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Key Unit Beta Row */}
                                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-white/20 transition-all group">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-[#1d2026] flex items-center justify-center text-[#b9cacb]">
                                                <span className="material-symbols-outlined">key</span>
                                            </div>
                                            <div>
                                                <p className="font-bold text-white text-sm">Development Key Beta</p>
                                                <p className="font-['JetBrains_Mono'] text-xs text-[#b9cacb]/60 mt-0.5">sk-test-01...99Zp</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-6">
                                            <div className="text-right">
                                                <p className="text-[10px] font-['JetBrains_Mono'] text-[#b9cacb]/50 uppercase tracking-widest">Usage</p>
                                                <p className="font-['JetBrains_Mono'] text-[#00dbe9] font-bold mt-0.5">$12.10</p>
                                            </div>
                                            <button className="p-2 rounded-lg bg-white/5 opacity-0 group-hover:opacity-100 transition-all text-[#b9cacb] hover:text-[#ffb4ab]" title="Revoke Key">
                                                <span className="material-symbols-outlined">delete_forever</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-8 w-full mt-6">
                                <div className="flex items-center justify-between text-xs font-['JetBrains_Mono'] font-bold text-[#b9cacb]/50 uppercase tracking-tighter mb-2">
                                    <span>Project Budget Threshold</span>
                                    <span className="text-[#00f0ff] font-bold">$2,500.00 Max</span>
                                </div>
                                <div className="w-full h-1.5 bg-[#32353c] rounded-full overflow-hidden">
                                    <div className="h-full bg-[#00f0ff] shadow-[0_0_10px_rgba(0,240,255,0.5)] transition-all duration-1000" style={{ width: '54%' }}></div>
                                </div>
                            </div>
                        </section>

                        {/* Box 2: Failover Load Balance Protocols (Span 4) */}
                        <section className={`col-span-4 backdrop-blur-[20px] bg-white/[0.05] border border-white/10 rounded-3xl p-8 flex flex-col justify-between ${cardHoverStyles}`}>
                            <div>
                                <h3 className="text-[24px] font-semibold tracking-tight text-white font-['Sora'] mb-6">Failover Logic</h3>
                                <div className="space-y-6">
                                    {[
                                        { title: 'Auto-Switching', desc: 'Transfer load on latency spikes', checked: true },
                                        { title: 'Backup Nodes', desc: 'Prioritize local instances', checked: false },
                                        { title: 'Rate Limiting', desc: 'Force stop at 95% quota', checked: true }
                                    ].map((toggle, i) => (
                                        <div key={i} className="flex items-center justify-between w-full">
                                            <div>
                                                <p className="font-bold text-white text-sm">{toggle.title}</p>
                                                <p className="text-xs text-[#b9cacb]/70 mt-0.5">{toggle.desc}</p>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input defaultChecked={toggle.checked} className="sr-only peer" type="checkbox" />
                                                <div className="w-11 h-6 bg-[#32353c] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#00dbe9]"></div>
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-8 p-4 border border-white/10 rounded-2xl bg-[#10131a]/30 flex flex-col gap-1 w-full box-border">
                                <p className="font-['JetBrains_Mono'] text-[10px] font-bold text-[#b9cacb]/50 uppercase tracking-widest">Current Route</p>
                                <div className="flex items-center gap-2 text-[#00dbe9] mt-1 text-sm font-bold">
                                    <span className="material-symbols-outlined text-sm">lan</span>
                                    <span>AWS-US-EAST-1 (Primary)</span>
                                </div>
                            </div>
                        </section>

                        {/* Box 3: Web3 Infrastructure fabric nodes status block (Span 12) */}
                        <section className={`col-span-12 backdrop-blur-[20px] bg-white/[0.05] border border-white/10 rounded-3xl p-8 ${cardHoverStyles}`}>
                            <div className="flex justify-between items-center mb-8 w-full">
                                <div>
                                    <h2 className="text-[24px] font-semibold tracking-tight text-white font-['Sora']">Web3 Node Fabric</h2>
                                    <p className="text-sm text-[#b9cacb]/70 mt-1">Real-time status of Alchemy, Infura, and Etherscan uplinks.</p>
                                </div>
                                <div className="flex gap-4 shrink-0 font-['JetBrains_Mono']">
                                    <div className="text-center px-4">
                                        <p className="text-xs text-[#b9cacb]/50 uppercase mb-1 font-bold">Avg Latency</p>
                                        <p className="text-[#00f0ff] text-xl font-bold">24ms</p>
                                    </div>
                                    <div className="w-[1px] h-10 bg-white/10"></div>
                                    <div className="text-center px-4">
                                        <p className="text-xs text-[#b9cacb]/50 uppercase mb-1 font-bold">Total Calls</p>
                                        <p className="text-white text-xl font-bold">842.1k</p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
                                {/* Alchemy Node */}
                                <div className="p-6 rounded-2xl bg-white/5 border border-white/5 flex flex-col justify-between gap-6 relative overflow-hidden group min-h-[160px]">
                                    <div className="flex justify-between items-start z-10 w-full">
                                        <div className="flex flex-col">
                                            <span className="font-['JetBrains_Mono'] text-[10px] font-bold text-[#b9cacb]/50 uppercase tracking-wider">Node Provider</span>
                                            <span className="text-[24px] font-semibold text-white font-['Sora'] mt-1">Alchemy</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#00dbe9]/20 rounded-md text-[#00dbe9]">
                                            <span className="material-symbols-outlined text-sm">bolt</span>
                                            <span className="text-[10px] font-bold font-['JetBrains_Mono']">ACTIVE</span>
                                        </div>
                                    </div>
                                    <div className="z-10 w-full">
                                        <p className="text-xs text-[#b9cacb]/60 mb-2 font-medium">Usage (100k daily limit)</p>
                                        <div className="w-full h-1 bg-[#32353c] rounded-full overflow-hidden">
                                            <div className="h-full bg-[#00dbe9] w-3/4 rounded-full"></div>
                                        </div>
                                        <p className="text-right text-[10px] text-[#b9cacb]/50 mt-1 font-['JetBrains_Mono'] font-medium">75.4% Capacity</p>
                                    </div>
                                    <div className="flex justify-between items-center z-10 pt-4 border-t border-white/5 text-xs text-[#b9cacb]/60 font-semibold w-full">
                                        <span>ETH-MAINNET</span>
                                        <span className="font-['JetBrains_Mono'] text-[#00f0ff]">v3.2.0</span>
                                    </div>
                                    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[#00dbe9]/10 blur-3xl rounded-full group-hover:bg-[#00dbe9]/20 transition-all pointer-events-none" />
                                </div>

                                {/* Infura Node */}
                                <div className="p-6 rounded-2xl bg-white/5 border border-white/5 flex flex-col justify-between gap-6 relative overflow-hidden group min-h-[160px]">
                                    <div className="flex justify-between items-start z-10 w-full">
                                        <div className="flex flex-col">
                                            <span className="font-['JetBrains_Mono'] text-[10px] font-bold text-[#b9cacb]/50 uppercase tracking-wider">Node Provider</span>
                                            <span className="text-[24px] font-semibold text-white font-['Sora'] mt-1">Infura</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#32353c] rounded-md text-[#b9cacb]">
                                            <span className="material-symbols-outlined text-sm">pause</span>
                                            <span className="text-[10px] font-bold font-['JetBrains_Mono']">STANDBY</span>
                                        </div>
                                    </div>
                                    <div className="z-10 w-full">
                                        <p className="text-xs text-[#b9cacb]/60 mb-2 font-medium">Usage (Unlimited)</p>
                                        <div className="w-full h-1 bg-[#32353c] rounded-full overflow-hidden">
                                            <div className="h-full bg-[#b9cacb] w-1/12 rounded-full opacity-30"></div>
                                        </div>
                                        <p className="text-right text-[10px] text-[#b9cacb]/50 mt-1 font-['JetBrains_Mono'] font-medium">2.1% Capacity</p>
                                    </div>
                                    <div className="flex justify-between items-center z-10 pt-4 border-t border-white/5 text-xs text-[#b9cacb]/60 font-semibold w-full">
                                        <span>POLYGON-POS</span>
                                        <span className="font-['JetBrains_Mono'] text-[#00f0ff]">v1.1.2</span>
                                    </div>
                                </div>

                                {/* Etherscan API */}
                                <div className="p-6 rounded-2xl bg-white/5 border border-white/5 flex flex-col justify-between gap-6 relative overflow-hidden group min-h-[160px]">
                                    <div className="flex justify-between items-start z-10 w-full">
                                        <div className="flex flex-col">
                                            <span className="font-['JetBrains_Mono'] text-[10px] font-bold text-[#b9cacb]/50 uppercase tracking-wider">API Endpoint</span>
                                            <span className="text-[24px] font-semibold text-white font-['Sora'] mt-1">Etherscan</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#93000a]/20 border border-[#93000a]/30 rounded-md text-[#ffb4ab]">
                                            <span className="material-symbols-outlined text-sm">warning</span>
                                            <span className="text-[10px] font-bold font-['JetBrains_Mono']">RATELIMITED</span>
                                        </div>
                                    </div>
                                    <div className="z-10 w-full">
                                        <p className="text-xs text-[#b9cacb]/60 mb-2 font-medium">Usage (5/sec limit)</p>
                                        <div className="w-full h-1 bg-[#32353c] rounded-full overflow-hidden">
                                            <div className="h-full bg-[#ffb4ab] w-[98%] rounded-full shadow-[0_0_8px_rgba(255,180,171,0.5)]"></div>
                                        </div>
                                        <p className="text-right text-[10px] text-[#ffb4ab] mt-1 font-['JetBrains_Mono'] font-medium">98.2% Stress</p>
                                    </div>
                                    <div className="flex justify-between items-center z-10 pt-4 border-t border-white/5 text-xs text-[#b9cacb]/60 font-semibold w-full">
                                        <span>DATA-SCRAPER-01</span>
                                        <span className="font-['JetBrains_Mono'] text-[#00f0ff]">TLS-1.3</span>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Box 4: Terminal live stream transaction data stream (Span 12) */}
                        <section className={`col-span-12 backdrop-blur-[20px] bg-white/[0.05] border border-white/10 rounded-3xl p-8 overflow-hidden h-64 flex flex-col ${cardHoverStyles}`}>
                            <div className="flex items-center gap-2 mb-4 shrink-0">
                                <span className="material-symbols-outlined text-[#00dbe9] text-base">terminal</span>
                                <h3 className="font-['JetBrains_Mono'] text-xs font-bold uppercase tracking-widest text-[#b9cacb]/70">Live Transaction Stream</h3>
                            </div>

                            <div className="flex-1 overflow-y-auto font-['JetBrains_Mono'] text-xs space-y-1 custom-scrollbar">
                                {streamLogs.map((log, index) => (
                                    <div key={index} className="flex gap-4 opacity-80 border-b border-white/5 py-1 w-full box-border items-center">
                                        <span className={`${log.color} font-bold`}>{log.type}</span>
                                        <span className="text-[#b9cacb] font-medium">{log.text}</span>
                                        <span className="ml-auto text-[10px] opacity-40 font-medium">{log.time}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                    </div>
                </div>
            </main >

        </div>
    );
}
