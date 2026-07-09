import { useEffect, useState, useRef } from 'react';
import AdminHeader from './AdminHeader';

export default function SupportMessage() {
    const [activeTicket, setActiveTicket] = useState('#TX-9021');
    const [messageText, setMessageText] = useState('');
    const ticketsList = [
        { id: '#TX-9021', time: '2m ago', title: 'API Rate Limit Expansion', body: 'User requesting tier-3 access for institutional...', priority: true, tech: true, active: true },
        { id: '#TX-8942', time: '15m ago', title: 'Failed Node Connection', body: 'Client reports 502 error when syncing cold wallet...', priority: false, tech: false },
        { id: '#TX-8831', time: '1h ago', title: 'Vault Recovery Assistance', body: '2FA lockout on legacy account. Verified KYC...', priority: false, tech: false },
        { id: '#TX-8820', time: '3h ago', title: 'Deposit Delay Query', body: 'Polygon network congestion causing lag...', priority: false, tech: false },
    ];

    const [chatHistory, setChatHistory] = useState([
        {
            id: 1,
            sender: 'user',
            avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCOGImALs1LTOXYus4XFNQf5KvQ3c5N5YsPeDtzLBAeAt0Jv-KNR1IKH55Ql4qxDz2SFIWTDJvWeqJlMt5s1scSsZt4axsucW1ZHwV8xDjpDiiEJ89qIM4K-G_QQhKzNQfDPOlhSUy3ipuV16uVgIm_CAJdQG8izQWqvJIVuVbQ3V9BeCroFQgfdeiKxkDe6pjb-LUPIfy6XKznTbKjATkbAb_lB92DuGFrvsg700rBihYRLcm4jrHmRbAWt_FxlQuOT_88zW0vvYD',
            message: "Hello Support Team, we are looking to expand our current API usage for our institutional trading platform. Currently, we are hitting the 1,000 req/min limit during peak volatility. We'd like to request a bump to Tier 3 limits (5,000 req/min) for our production environment.",
            timestamp: '14:02'
        },
        {
            id: 2,
            sender: 'system',
            message: 'Metadata Verified: Tier 2 Institutional Account'
        },
        {
            id: 3,
            sender: 'admin',
            message: "Hi there! I've reviewed your account history and transaction volume. You are indeed eligible for a Tier 3 expansion. Before I proceed, could you please confirm the primary API keys that require the upgrade?",
            timestamp: '14:10'
        }
    ]);

    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let width = window.innerWidth;
        let height = window.innerHeight;
        let particles = [];
        let animationFrameId;

        const init = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            particles = [];
            for (let i = 0; i < 40; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    size: Math.random() * 1.5 + 0.5,
                    vx: Math.random() * 0.2 - 0.1,
                    vy: Math.random() * 0.2 - 0.1,
                    alpha: Math.random() * 0.5
                });
            }
        };

        const draw = () => {
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = 'rgba(0, 219, 233, 0.4)';
            particles.forEach((p) => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.globalAlpha = p.alpha;
                ctx.fill();

                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;
            });
            animationFrameId = requestAnimationFrame(draw);
        };

        window.addEventListener('resize', init);
        init();
        draw();

        return () => {
            window.removeEventListener('resize', init);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!messageText.trim()) return;

        const newReply = {
            id: Date.now(),
            sender: 'admin',
            message: messageText,
            timestamp: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
        };

        setChatHistory((prev) => [...prev, newReply]);
        setMessageText('');
    };

    return (
        <div className="flex-1 flex flex-col h-full min-w-0 relative z-10 overflow-hidden text-left select-none">

            {/* BACKGROUND PARTICLES LAYER */}
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0 pointer-events-none" />

            {/* TOP PANEL NAVBAR HEADER */}
            <AdminHeader isScrolled={true} searchPlaceholder="Search tickets..." />

            {/* THREE-PANE LAYOUT SPLIT LAYER BLOCK */}
            <div className="flex flex-1 overflow-hidden w-full relative z-10 h-full pt-20">

                {/* PANE 1: LEFT HAND ACTIVE TICKETS SIDE PANEL */}
                <section className="w-80 lg:w-96 border-r border-white/10 flex flex-col bg-[#191c22]/20 backdrop-blur-md shrink-0 h-full">
                    <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/[0.02]">
                        <span className="font-['JetBrains_Mono'] text-[#b9cacb] uppercase text-xs font-bold tracking-widest">Active Tickets (24)</span>
                        <span className="material-symbols-outlined text-[#b9cacb] text-lg cursor-pointer hover:text-white">filter_list</span>
                    </div>

                    <div className="flex-1 overflow-y-auto divide-y divide-white/5 custom-feed-scroll">
                        {ticketsList.map((ticket) => {
                            const isSelected = activeTicket === ticket.id;
                            return (
                                <div
                                    key={ticket.id}
                                    onClick={() => setActiveTicket(ticket.id)}
                                    className={`p-5 cursor-pointer transition-all duration-200 border-l-4 ${isSelected ? 'bg-white/5 border-l-[#00dbe9] opacity-100' : 'border-l-transparent opacity-70 hover:bg-white/[0.02] hover:opacity-90'}`}
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <span className={`font-['JetBrains_Mono'] text-xs font-bold ${isSelected ? 'text-[#00dbe9]' : 'text-[#b9cacb]'}`}>{ticket.id}</span>
                                        <span className="text-[10px] text-[#b9cacb]/50 font-medium">{ticket.time}</span>
                                    </div>
                                    <h3 className="font-['Sora'] text-sm font-bold mb-1 text-white">{ticket.title}</h3>
                                    <p className="text-xs text-[#b9cacb] line-clamp-1 mb-2.5 font-normal leading-relaxed">{ticket.body}</p>
                                    <div className="flex gap-2">
                                        {ticket.priority && <span className="bg-[#00f0ff]/10 text-[#00dbe9] px-2 py-0.5 rounded text-[10px] border border-[#00dbe9]/20 font-['JetBrains_Mono'] font-bold tracking-wide">PRIORITY</span>}
                                        {ticket.tech && <span className="bg-[#b600f8]/10 text-[#ebb2ff] px-2 py-0.5 rounded text-[10px] border border-[#b600f8]/20 font-['JetBrains_Mono'] font-bold tracking-wide">TECH</span>}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* PANE 2: CENTRAL MESSAGING STACK AREA */}
                <section className="flex-1 flex flex-col bg-[#10131a] relative overflow-hidden h-full border-r border-white/10">
                    <div className="absolute inset-0 opacity-10 pointer-events-none [background-image:radial-gradient(circle,rgba(0,219,233,0.1)_1px,transparent_1px)] [background-size:32px_32px]"></div>

                    {/* Conversation Header View */}
                    <div className="p-6 border-b border-white/10 backdrop-blur-xl bg-[#10131a]/80 flex justify-between items-center z-10 shrink-0">
                        <div>
                            <h2 className="text-xl font-['Sora'] font-bold text-white">API Rate Limit Expansion</h2>
                            <div className="flex items-center gap-3 mt-1.5">
                                <div className="flex items-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-[#00dbe9] shadow-[0_0_8px_rgba(0,219,233,0.8)]"></span>
                                    <span className="font-['JetBrains_Mono'] text-xs text-[#00dbe9] font-bold uppercase tracking-wider">Status: Active</span>
                                </div>
                                <span className="text-white/20 text-xs font-light">|</span>
                                <span className="text-xs text-[#b9cacb]/60 font-['JetBrains_Mono'] font-medium">Opened: Oct 24, 14:02 UTC</span>
                            </div>
                        </div>
                        <div className="flex gap-4 shrink-0 font-medium">
                            {/* REFACTORED TO MATCH THE EXACT SOLID NEON BLUE DECORATIVE SPEC */}
                            <button className="bg-[#00f0ff] text-[#00363a] font-['Sora'] font-bold px-6 py-2 rounded-lg text-sm transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:brightness-110">
                                Resolve
                            </button>
                            <button className="px-6 py-2 rounded-lg border border-[#00dbe9]/40 text-[#00dbe9] hover:bg-[#00dbe9]/10 transition-all">
                                Escalate
                            </button>
                        </div>
                    </div>

                    {/* Scrollable Conversation Stream Stack */}
                    <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-feed-scroll z-10">
                        {chatHistory.map((item) => {
                            if (item.sender === 'system') {
                                return (
                                    <div key={item.id} className="flex justify-center w-full">
                                        <span className="bg-white/5 border border-white/10 text-[10px] font-['JetBrains_Mono'] font-bold text-[#b9cacb] px-4 py-1 rounded-full uppercase tracking-widest">{item.message}</span>
                                    </div>
                                );
                            }

                            const isAdmin = item.sender === 'admin';
                            return (
                                <div key={item.id} className={`flex gap-4 max-w-2xl ${isAdmin ? 'ml-auto flex-row-reverse' : ''}`}>
                                    {isAdmin ? (
                                        <div className="w-10 h-10 rounded-lg bg-[#00f0ff]/10 border border-[#00dbe9]/30 flex items-center justify-center text-[#00dbe9] shrink-0 h-min">
                                            <span className="material-symbols-outlined">support_agent</span>
                                        </div>
                                    ) : (
                                        <div className="relative">
                                            <img alt="User Avatar" className="w-10 h-10 rounded-lg border border-white/10 shrink-0 h-min object-cover" src={item.avatar} />
                                            {/* Status indicators for institutional operator cards */}
                                            <div className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-[#10131a] flex items-center justify-center">
                                                <div className="w-1.5 h-1.5 rounded-full bg-[#00dbe9]"></div>
                                            </div>
                                        </div>
                                    )}

                                    <div className={`space-y-2 ${isAdmin ? 'text-right' : ''}`}>
                                        <div className={`p-5 rounded-2xl border ${isAdmin ? 'bg-[#00f0ff]/5 border-[#00dbe9]/20 rounded-tr-none' : 'backdrop-blur-md bg-white/[0.05] border-white/10 rounded-tl-none'}`}>
                                            <p className="text-sm leading-relaxed text-[#e1e2eb] font-normal">{item.message}</p>
                                        </div>
                                        <span className={`text-[10px] font-['JetBrains_Mono'] font-bold tracking-wide ${isAdmin ? 'text-[#00dbe9] mr-1' : 'text-[#b9cacb] ml-1'}`}>
                                            {isAdmin ? `ADMIN (YOU) • ${item.timestamp}` : `USER • ${item.timestamp}`}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Input Composer Editor Area */}
                    <div className="p-6 bg-[#191c22]/40 backdrop-blur-2xl border-t border-white/10 z-20 shrink-0">
                        <form onSubmit={handleSendMessage} className="backdrop-blur-md bg-white/[0.05] border border-white/10 rounded-xl p-2 flex flex-col">
                            <textarea
                                value={messageText}
                                onChange={(e) => setMessageText(e.target.value)}
                                className="bg-transparent border-none focus:ring-0 text-white p-4 resize-none h-24 text-sm focus:outline-none placeholder:text-[#b9cacb]/30 font-medium"
                                placeholder="Write a response..."
                                spellCheck="false"
                            />
                            <div className="flex justify-between items-center p-2 pt-0 w-full">
                                <div className="flex gap-1">
                                    <button type="button" className="w-8 h-8 flex items-center justify-center rounded hover:bg-white/10 text-[#b9cacb] hover:text-white transition-colors"><span className="material-symbols-outlined text-xl">attach_file</span></button>
                                    <button type="button" className="w-8 h-8 flex items-center justify-center rounded hover:bg-white/10 text-[#b9cacb] hover:text-white transition-colors"><span className="material-symbols-outlined text-xl">mood</span></button>
                                    <button type="button" className="w-8 h-8 flex items-center justify-center rounded hover:bg-white/10 text-[#b9cacb] hover:text-white transition-colors"><span className="material-symbols-outlined text-xl">code</span></button>
                                </div>
                                <button type="submit" className="bg-[#00dbe9] text-[#00363a] px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:brightness-110 active:scale-95 transition-all text-sm font-['Sora'] shadow-[0_0_20px_rgba(0,240,255,0.3)]">
                                    <span>Send</span>
                                    <span className="material-symbols-outlined text-sm">send</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </section>

                {/* PANE 3: RIGHT HAND META INFORMATION DRAWER */}
                <aside className="w-72 lg:w-80 border-l border-white/10 bg-[#191c22]/20 backdrop-blur-md p-6 flex flex-col gap-6 overflow-y-auto custom-feed-scroll h-full shrink-0">
                    <div>
                        <h4 className="font-['JetBrains_Mono'] text-[#b9cacb]/50 uppercase text-[10px] font-bold tracking-widest mb-4">User Identity</h4>
                        <div className="backdrop-blur-[20px] bg-gradient-to-br from-white/[0.06] to-transparent border border-white/10 p-4 rounded-xl flex flex-col items-center text-center">
                            <img alt="User Profile Detail" className="w-20 h-20 rounded-full border-2 border-[#00dbe9]/30 mb-3 shadow-[0_0_15px_rgba(0,219,233,0.1)] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0hclGJ2E-NNdUJPSqfb4jLBANFyl5lao0SIuT3LR0A3aYwA_-_5cCXqn7xoHIjBoX1bh0iOAZy0XOQf6nqwEWS-hRdaIWQBhRwhVqUHQeHsldkbq7i-oGRNLSGrb_7NAhmgbQ1Sc2vF2xutZST4Q-zNov6W23RqT5csPJyZIrjNqqvEWHH4NFwW24RiZ7hEYBu3e-88NG-3tn8xs5ggQAistI96lVB8WkJgyoYy9s0k7eO0Skn8EKRA2Qo4ZccHifYkKAveef1_w_" />
                            <h3 className="font-['Sora'] text-base font-bold text-white">Alex Vance</h3>
                            <p className="text-xs text-[#b9cacb]/70 font-normal mt-0.5">vance.crypto@enterprise.io</p>
                            <div className="mt-4 flex flex-wrap justify-center gap-2 font-['JetBrains_Mono'] text-[10px] font-bold">
                                <span className="bg-[#b600f8]/20 text-[#ebb2ff] px-3 py-1 rounded-full border border-[#b600f8]/30">PLAN: TIER 2</span>
                                <span className="bg-[#00f0ff]/20 text-[#00dbe9] px-3 py-1 rounded-full border border-[#00dbe9]/30">RANK: VIP</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-['JetBrains_Mono'] text-[#b9cacb]/50 uppercase text-[10px] font-bold tracking-widest mb-4">Account Analytics</h4>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center text-sm font-medium">
                                <span className="text-[#b9cacb]">Total Volume</span>
                                <span className="font-['JetBrains_Mono'] text-[#00dbe9] font-bold">$1.2M</span>
                            </div>
                            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                                <div className="bg-[#00dbe9] h-full w-[75%] shadow-[0_0_10px_rgba(0,219,233,0.5)]"></div>
                            </div>
                            <div className="flex justify-between items-center text-sm font-medium">
                                <span className="text-[#b9cacb]">Uptime Req.</span>
                                <span className="font-['JetBrains_Mono'] text-[#ebb2ff] font-bold">99.8%</span>
                            </div>
                            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                                <div className="bg-[#b600f8] h-full w-[99%] shadow-[0_0_10px_rgba(182,0,248,0.5)]"></div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-['JetBrains_Mono'] text-[#b9cacb]/50 uppercase text-[10px] font-bold tracking-widest mb-4">Security Insights</h4>
                        <div className="space-y-2.5">
                            {[
                                { label: 'KYC VERIFIED', glow: 'bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]' },
                                { label: '2FA ENABLED', glow: 'bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]' },
                                { label: 'IP: 192.168.1.1 (US)', glow: 'bg-[#00dbe9] shadow-[0_0_8px_rgba(0,219,233,0.6)]' }
                            ].map((item, index) => (
                                <div key={index} className="flex items-center gap-2 p-3 rounded-lg bg-[#32353c]/30 border border-white/5 font-['JetBrains_Mono'] text-xs font-semibold">
                                    <span className={`w-2 h-2 rounded-full shrink-0 ${item.glow}`}></span>
                                    <span>{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-auto pt-4 w-full">
                        <button className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-[#b9cacb] hover:text-white hover:bg-white/10 transition-all text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 font-['JetBrains_Mono']">
                            <span className="material-symbols-outlined text-sm">history</span>
                            <span>Ticket History</span>
                        </button>
                    </div>
                </aside>

            </div>

        </div>
    );
}
