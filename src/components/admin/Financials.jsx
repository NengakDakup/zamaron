import { useEffect, useState } from 'react';
import AdminHeader from './AdminHeader';

export default function Financials() {

    const [revenueData, setRevenueData] = useState([
        { id: '#TX-8821', tier: 'Elite', color: '#00dbe9', amount: '+$4,200.00', time: 'Just now' },
        { id: '#TX-8819', tier: 'Omniscient', color: '#b600f8', amount: '+$12,500.00', time: '2m ago' },
        { id: '#TX-8815', tier: 'Initiate', color: '#849495', amount: '+$299.00', time: '5m ago' },
        { id: '#TX-8812', tier: 'Elite', color: '#00dbe9', amount: '+$4,200.00', time: '12m ago' },
        { id: '#TX-8809', tier: 'Omniscient', color: '#b600f8', amount: '+$12,500.00', time: '18m ago' },
    ]);

    // Handle pointer coordinate tracking across cards
    const [mousePositions, setMousePositions] = useState({});

    const handleMouseMove = (e, cardId) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setMousePositions((prev) => ({
            ...prev,
            [cardId]: { x, y }
        }));
    };

    const handleMouseLeave = (cardId) => {
        setMousePositions((prev) => {
            const updated = { ...prev };
            delete updated[cardId];
            return updated;
        });
    };

    const getGlassStyle = (cardId) => {
        const pos = mousePositions[cardId];
        if (!pos) return { background: 'rgba(255, 255, 255, 0.05)' };
        return {
            background: `radial-gradient(circle at ${pos.x}px ${pos.y}px, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.05) 50%, transparent 80%)`
        };
    };

    useEffect(() => {
        const interval = setInterval(() => {
            if (Math.random() > 0.7) {
                const tiers = [
                    { name: 'Elite', color: '#00dbe9', amt: '+$4,200.00' },
                    { name: 'Omniscient', color: '#b600f8', amt: '+$12,500.00' },
                    { name: 'Initiate', color: '#849495', amt: '+$299.00' }
                ];
                const randomTier = tiers[Math.floor(Math.random() * tiers.length)];
                setRevenueData(prev => [
                    {
                        id: `#TX-${Math.floor(1000 + Math.random() * 9000)}`,
                        tier: randomTier.name,
                        color: randomTier.color,
                        amount: randomTier.amt,
                        time: 'Just now'
                    },
                    ...prev.map(tx => tx.time === 'Just now' ? { ...tx, time: '1m ago' } : tx).slice(0, 4)
                ]);
            }
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const [isScrolled, setIsScrolled] = useState(false);
    const handleScroll = (e) => {
        setIsScrolled(e.target.scrollTop > 10);
    };

    return (
        <div className="flex-1 flex flex-col h-full min-w-0 relative z-10 overflow-hidden text-left select-none bg-[radial-gradient(circle_at_20%_30%,rgba(182,0,248,0.05)_0%,transparent_40%),radial-gradient(circle_at_80%_70%,rgba(0,219,233,0.05)_0%,transparent_40%)]">

            {/* HEADER PANEL */}
            <AdminHeader isScrolled={isScrolled} searchPlaceholder="Search transactions..." />

            {/* MAIN DISPLAY SCENE CANVAS */}
            <div onScroll={handleScroll} className="flex-1 overflow-y-auto p-12 pt-32 space-y-8 box-border h-full">

                {/* HERO STATS CHIPS ROW */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full">
                    {[
                        { id: 'rev', label: 'Total Revenue', value: '$2.4M', change: '+12.5%', sub: 'vs last month', icon: 'payments', accent: 'text-[#00dbe9]', decor: true },
                        { id: 'mrr', label: 'MRR', value: '$180k', change: '+4.2%', sub: 'Net new expansion', icon: 'refresh', accent: 'text-[#ebb2ff]' },
                        { id: 'churn', label: 'Churn Rate', value: '1.8%', change: '-0.4%', sub: 'Optimizing retention', icon: 'person_remove', accent: 'text-[#ffb4ab]' },
                        { id: 'subs', label: 'Active Subs', value: '12,450', change: '+890', sub: 'Since last quarter', icon: 'group', accent: 'text-[#00f0ff]' },
                    ].map((card) => (
                        <div
                            key={card.id}
                            onMouseMove={(e) => handleMouseMove(e, card.id)}
                            onMouseLeave={() => handleMouseLeave(card.id)}
                            style={getGlassStyle(card.id)}
                            className="backdrop-blur-[20px] p-6 rounded-2xl relative overflow-hidden transition-all duration-300 hover:scale-[1.01]"
                        >
                            <div className="flex justify-between items-start mb-4 relative z-10">
                                <p className="text-[#b9cacb] text-sm font-medium uppercase tracking-wider">{card.label}</p>
                                <span className="material-symbols-outlined text-xl">{card.icon}</span>
                            </div>
                            {/* MATCHED HTML FULL SCALE SIZE */}
                            <h2 className="text-[32px] font-semibold tracking-tight text-white font-['Sora'] leading-tight relative z-10">{card.value}</h2>
                            <div className="mt-4 flex items-center gap-2 relative z-10">
                                <span className={`${card.accent} text-xs font-['JetBrains_Mono'] font-bold`}>{card.change}</span>
                                <span className="text-[#b9cacb]/60 text-[10px] font-medium">{card.sub}</span>
                            </div>
                            {card.decor && (
                                <div className="absolute -right-2 -bottom-2 text-[#00dbe9] opacity-[0.12] pointer-events-none z-0">
                                    <svg className="w-24 h-24" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"></path>
                                    </svg>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* MID LAYER PANEL */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full items-stretch">

                    {/* Revenue Velocity Board */}
                    <div className="lg:col-span-2 backdrop-blur-[40px] bg-[#131722]/85 p-8 rounded-3xl flex flex-col justify-between min-h-[380px]">
                        <div className="flex justify-between items-center w-full mb-4">
                            <div>
                                {/* MATCHED HTML FULL SCALE SIZE */}
                                <h3 className="text-[24px] font-semibold tracking-tight text-white font-['Sora']">Revenue Velocity</h3>
                                <p className="text-sm text-[#b9cacb]/70 mt-1">Growth projection vs actual realization</p>
                            </div>
                            <div className="flex gap-2 shrink-0">
                                <button className="px-4 py-1.5 text-xs rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all font-medium">Monthly</button>
                                <button className="px-4 py-1.5 text-xs rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-[#00dbe9] font-medium">Quarterly</button>
                            </div>
                        </div>

                        {/* Chart Canvas */}
                        <div className="h-[220px] w-full relative flex items-end justify-between px-4 pb-6 mt-4">
                            <div className="absolute inset-0 flex items-end">
                                <svg className="w-full h-full" viewBox="0 0 800 220" preserveAspectRatio="none">
                                    <defs>
                                        <linearGradient id="chartGradient" x1="0%" x2="0%" y1="0%" y2="100%">
                                            <stop offset="0%" style={{ stopColor: 'rgba(0, 219, 233, 0.35)', stopOpacity: 1 }}></stop>
                                            <stop offset="100%" style={{ stopColor: 'rgba(0, 219, 233, 0)', stopOpacity: 1 }}></stop>
                                        </linearGradient>
                                    </defs>
                                    <path d="M0,180 C100,150 200,170 300,120 C400,70 500,100 600,60 C700,20 800,40 800,40 L800,220 L0,220 Z" fill="url(#chartGradient)"></path>
                                    <path d="M0,180 C100,150 200,170 300,120 C400,70 500,100 600,60 C700,20 800,40 800,40" fill="none" stroke="#00dbe9" strokeWidth="3.5" strokeLinecap="round"></path>
                                    <circle cx="300" cy="120" fill="#10131a" stroke="#00dbe9" strokeWidth="2.5" r="5"></circle>
                                    <circle cx="600" cy="60" fill="#10131a" stroke="#00dbe9" strokeWidth="2.5" r="5"></circle>
                                </svg>
                            </div>
                            <div className="text-[10px] text-[#b9cacb]/40 font-['JetBrains_Mono'] font-bold absolute bottom-0 left-0 right-0 w-full flex justify-between px-2">
                                <span>JAN</span><span>FEB</span><span>MAR</span><span>APR</span><span>MAY</span><span>JUN</span><span>JUL</span>
                            </div>
                        </div>

                        {/* MATCHED HTML FULL SCALE SIZE */}
                        <div className="grid grid-cols-3 gap-4 pt-6 mt-4 border-t border-white/5 w-full">
                            <div className="text-center">
                                <p className="text-[10px] text-[#b9cacb]/50 uppercase font-['JetBrains_Mono'] font-bold mb-1 tracking-wider">Forecast Accuracy</p>
                                <p className="text-[24px] font-bold text-white font-['Sora']">98.2%</p>
                            </div>
                            <div className="text-center">
                                <p className="text-[10px] text-[#b9cacb]/50 uppercase font-['JetBrains_Mono'] font-bold mb-1 tracking-wider">Growth Rate</p>
                                <p className="text-[24px] font-bold text-[#ebb2ff] font-['Sora']">+14%</p>
                            </div>
                            <div className="text-center">
                                <p className="text-[10px] text-[#b9cacb]/50 uppercase font-['JetBrains_Mono'] font-bold mb-1 tracking-wider">CAC Payback</p>
                                <p className="text-[24px] font-bold text-[#00dbe9] font-['Sora']">4.2mo</p>
                            </div>
                        </div>
                    </div>

                    {/* Distribution Tiers */}
                    <div
                        onMouseMove={(e) => handleMouseMove(e, 'tiers')}
                        onMouseLeave={() => handleMouseLeave('tiers')}
                        style={getGlassStyle('tiers')}
                        className="backdrop-blur-[20px] p-8 rounded-3xl flex flex-col justify-between min-h-[380px] transition-all duration-300 hover:scale-[1.01]"
                    >
                        <div className="w-full relative z-10">
                            {/* MATCHED HTML FULL SCALE SIZE */}
                            <h3 className="text-[24px] font-semibold tracking-tight text-[#e1e2eb] font-['Sora'] mb-6">Tier Distribution</h3>
                            <div className="space-y-5">
                                <div className="space-y-1.5">
                                    <div className="flex justify-between items-center text-sm font-medium">
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-[#849495] shadow-[0_0_8px_#849495]"></span>
                                            <span className="text-[#e1e2eb]">Initiate</span>
                                        </div>
                                        <span className="text-xs font-['JetBrains_Mono'] text-[#b9cacb]/60 font-bold">6,420 Users</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-[#849495] w-[55%] rounded-full"></div>
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <div className="flex justify-between items-center text-sm font-medium">
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-[#00dbe9] shadow-[0_0_8px_#00dbe9]"></span>
                                            <span className="text-[#e1e2eb]">Elite</span>
                                        </div>
                                        <span className="text-xs font-['JetBrains_Mono'] text-[#b9cacb]/60 font-bold">4,110 Users</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-[#00dbe9] w-[35%] rounded-full"></div>
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <div className="flex justify-between items-center text-sm font-medium">
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-[#b600f8] shadow-[0_0_8px_#b600f8]"></span>
                                            <span className="text-[#e1e2eb]">Omniscient</span>
                                        </div>
                                        <span className="text-xs font-['JetBrains_Mono'] text-[#b9cacb]/60 font-bold">1,920 Users</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-[#b600f8] w-[15%] rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 bg-white/5 rounded-xl border border-white/5 mt-6 relative z-10">
                            <div className="flex items-start gap-3">
                                <span className="material-symbols-outlined text-[#ebb2ff] text-lg">auto_awesome</span>
                                <div>
                                    <p className="text-xs text-[#f8d8ff] font-bold mb-0.5">Growth Insight</p>
                                    <p className="text-[12px] text-[#b9cacb]/70 leading-relaxed font-normal">Elite tier conversion increased by 8% following the Q3 security audit release.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* LOWER TWO COLS CONTAINER */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full items-stretch mt-4">

                    {/* Live Settlements */}
                    <div
                        onMouseMove={(e) => handleMouseMove(e, 'settlements')}
                        onMouseLeave={() => handleMouseLeave('settlements')}
                        style={getGlassStyle('settlements')}
                        className="backdrop-blur-[20px] rounded-3xl flex flex-col h-[400px] overflow-hidden transition-all duration-300 hover:scale-[1.005]"
                    >
                        {/* MATCHED HTML FULL SCALE SIZE */}
                        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5 shrink-0 relative z-10">
                            <h4 className="text-[24px] font-semibold tracking-tight text-[#00f0ff] font-['Sora']">Live Settlements</h4>
                            <span className="flex items-center gap-1.5 text-[10px] font-['JetBrains_Mono'] font-bold text-[#00dbe9] animate-pulse">
                                <span className="w-1.5 h-1.5 rounded-full bg-current"></span> LIVE
                            </span>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 custom-feed-scroll font-['JetBrains_Mono'] text-[13px] relative z-10">
                            <table className="w-full text-left border-separate border-spacing-y-2">
                                <tbody>
                                    {revenueData.map((tx, idx) => (
                                        <tr key={idx} className="bg-white/5 hover:bg-white/10 transition-colors group cursor-pointer">
                                            <td className="px-4 py-3 rounded-l-xl border-y border-l border-white/5 text-[#b9cacb]/60 font-medium">
                                                {tx.id}
                                            </td>
                                            <td className="px-4 py-3 border-y border-white/5 text-white font-medium">
                                                <div className="flex items-center gap-2">
                                                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: tx.color, boxShadow: `0 0 8px ${tx.color}` }}></span>
                                                    {tx.tier}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 border-y border-white/5 text-[#00f0ff] font-bold">
                                                {tx.amount}
                                            </td>
                                            <td className="px-4 py-3 rounded-r-xl border-y border-r border-white/5 text-right text-[#b9cacb]/40 font-medium">
                                                {tx.time}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Regional Expansion Panel */}
                    <div
                        onMouseMove={(e) => handleMouseMove(e, 'regional')}
                        onMouseLeave={() => handleMouseLeave('regional')}
                        style={getGlassStyle('regional')}
                        className="backdrop-blur-[20px] rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between h-[400px] transition-all duration-300 hover:scale-[1.005]"
                    >
                        {/* MATCHED HTML FULL SCALE SIZE */}
                        <div className="relative z-10 text-left">
                            <h4 className="text-[24px] font-semibold tracking-tight text-white font-['Sora']">Regional Expansion</h4>
                            <p className="text-sm text-[#b9cacb]/60 mt-1 font-normal">North American clusters leading in node growth.</p>
                        </div>

                        {/* Pattern Canvas Background */}
                        <div className="absolute inset-0 opacity-15 pointer-events-none">
                            <svg height="100%" width="100%">
                                <defs>
                                    <pattern height="32" id="dots" patternUnits="userSpaceOnUse" width="32">
                                        <circle cx="2" cy="2" fill="#00dbe9" r="1"></circle>
                                    </pattern>
                                </defs>
                                <rect fill="url(#dots)" height="100%" width="100%"></rect>
                                <path d="M20 60 Q 150 130 320 60" fill="none" stroke="#b600f8" strokeWidth="1"></path>
                                <path d="M80 180 Q 240 40 420 180" fill="none" stroke="#00dbe9" strokeWidth="1"></path>
                            </svg>
                        </div>

                        {/* Sub-regions Cards layout columns */}
                        <div className="relative z-10 grid grid-cols-2 gap-4 mt-6 flex-1 items-center w-full">
                            {[
                                { region: 'North America', value: '$1.1M', shift: '+5%', color: 'text-[#00dbe9]' },
                                { region: 'Europe', value: '$0.8M', shift: '+3%', color: 'text-[#00dbe9]' },
                                { region: 'Asia Pacific', value: '$0.4M', shift: '+12%', color: 'text-[#ebb2ff]' },
                                { region: 'Emerging Mkts', value: '$0.1M', shift: '+28%', color: 'text-[#00f0ff]' }
                            ].map((item, index) => (
                                <div key={index} className="p-4 bg-white/[0.04] rounded-2xl flex flex-col justify-between h-[76px]">
                                    <p className="text-[10px] text-[#b9cacb]/50 uppercase font-bold tracking-wider">{item.region}</p>
                                    <div className="flex items-end gap-2 leading-none mt-1">
                                        {/* MATCHED HTML FULL SCALE SIZE */}
                                        <span className="text-[24px] font-bold text-white font-['Sora'] leading-none">{item.value}</span>
                                        <span className={`${item.color} text-[10px] font-['JetBrains_Mono'] font-bold pb-0.5`}>{item.shift}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="relative z-10 flex justify-end mt-4 shrink-0 w-full">
                            <button className="bg-[#00f0ff] hover:brightness-110 text-[#00363a] font-bold px-6 py-2.5 rounded-xl text-sm transition-all shadow-[0_0_20px_rgba(0,240,255,0.25)]">
                                Export Regional Data
                            </button>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
}