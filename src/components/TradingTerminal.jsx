import { useEffect, useState } from 'react';
import MainHeader from './MainHeader';

const TradingTerminal = ({ embedded = false }) => {
    const [streamLogs, setStreamLogs] = useState([]);

    // React equivalent of the JS data stream effect
    useEffect(() => {
        const hexChars = '0123456789abcdef';
        const actions = ['CALL', 'DELEGATECALL', 'STATICCALL', 'SSTORE', 'SLOAD'];

        const generateHash = () => {
            let hash = '0x';
            for (let i = 0; i < 40; i++) hash += hexChars[Math.floor(Math.random() * 16)];
            return hash;
        };

        const addStreamLine = () => {
            const action = actions[Math.floor(Math.random() * actions.length)];
            const hash1 = generateHash().substring(0, 18) + '...';
            const hash2 = generateHash().substring(0, 18) + '...';
            const isSuccess = Math.random() > 0.1; // 90% success rate

            const newLog = {
                id: Date.now() + Math.random(),
                time: new Date().toISOString().split('T')[1].substring(0, 8),
                action,
                hash1,
                hash2,
                isSuccess
            };

            setStreamLogs(prev => [newLog, ...prev].slice(0, 5));
        };

        // Initial fill
        for (let i = 0; i < 5; i++) addStreamLine();

        // Interval for live feed
        const interval = setInterval(addStreamLine, 800);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className={`bg-[#10131a] text-[#e1e2eb] font-['Geist'] text-[16px] leading-[24px] flex flex-col antialiased selection:bg-[#00f0ff]/30 selection:text-[#00f0ff] ${embedded ? 'min-h-[calc(100vh-4rem)]' : 'min-h-screen pt-20'}`}>

            {!embedded && <MainHeader />}

            {/* Main Content Canvas */}
            <main className={`flex-grow w-full max-w-[1280px] mx-auto px-[16px] md:px-[48px] flex flex-col gap-12 neural-bg relative ${embedded ? 'py-10 md:py-12' : 'py-12'}`}>

                {/* Hero Section */}
                <section className="text-center md:text-left grid grid-cols-4 md:grid-cols-12 gap-4 md:gap-6 items-center min-h-[409px] relative z-10">
                    <div className="col-span-4 md:col-span-7 flex flex-col gap-6">
                        <div className="inline-flex items-center gap-2 bg-[#00f0ff]/10 border border-[#00f0ff]/30 px-3 py-1 rounded-full w-fit mx-auto md:mx-0">
                            <span className="w-2 h-2 rounded-full bg-[#00f0ff] shadow-[0_0_8px_rgba(0,240,255,0.8)]"></span>
                            <span className="font-['JetBrains_Mono'] text-[14px] leading-[20px] tracking-[0.05em] font-medium text-[#00dbe9]">Zamaron Academy v2.0 Live</span>
                        </div>
                        <h1 className="font-['Sora'] text-[32px] leading-[40px] md:text-[48px] md:leading-[56px] font-bold tracking-[-0.01em] md:tracking-[-0.02em] text-[#dbfcff]">
                            Master the Art of Smart Contract Security.
                        </h1>
                        <p className="font-['Geist'] text-[18px] leading-[28px] text-[#b9cacb] max-w-2xl">
                            Elevate your blockchain expertise. Learn to identify vulnerabilities, audit deep logic exploits, and secure the decentralized web with our elite training program.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 mt-4 justify-center md:justify-start">
                            <button className="btn-neon text-[#006970] font-['JetBrains_Mono'] text-[14px] leading-[20px] tracking-[0.05em] font-medium px-8 py-4 rounded-lg flex items-center justify-center gap-2">
                                Start Your Learning Path
                                <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>arrow_forward</span>
                            </button>
                            <button className="btn-outline-glow text-[#dbfcff] font-['JetBrains_Mono'] text-[14px] leading-[20px] tracking-[0.05em] font-medium px-8 py-4 rounded-lg flex items-center justify-center gap-2">
                                <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>play_circle</span>
                                Watch Preview
                            </button>
                        </div>
                    </div>

                    {/* Hero Abstract Visual */}
                    {/* Container is relative but NOT overflow-hidden, so badges can overflow */}
                    <div className="col-span-4 md:col-span-5 relative h-[300px] md:h-[400px] z-20 mt-8 md:mt-0">

                        {/* The Image blended seamlessly with the dark background */}
                        <div className="w-full h-full relative flex items-center justify-center [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black_10%,transparent_100%)]">
                            <img
                                alt="Abstract blockchain visualization"
                                className="w-full h-full object-cover opacity-60 mix-blend-screen scale-110 pointer-events-none"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5Mxr1qpO4Z1OQMVqD7DW5RsVlTpTBPOzCMX8Dp2ZwvypnZixdvQGQmleJ60l65WEcfSTNuBc8YkqIY7z1l0TzDtTgXDodbd9YY8oCbeGareTpmnH8UjGACPhv0kT2o4YTOEVnpUB51iwTYCNKokggS95LHmmuMg72M7V9wBI3nPyNsZ9Roi31ko4fQ6zF3EQr5IbeEZo2V2SQPsmaRkPU2dFbZHSDdIAf7qrYUXYeypv6gwQw3JN9Dql_E5xkw7nqoZHfgxGHBqLk"
                            />
                        </div>

                        {/* Floating Elements over Image - Hanging off the edges */}
                        <div className="absolute -left-4 md:-left-12 top-[25%] glass-modal bg-[#10131a]/50 px-5 py-4 rounded-xl flex items-center gap-4 animate-pulse z-30 border border-[#ffb4ab]/30 shadow-2xl">
                            <span className="material-symbols-outlined text-[#ffb4ab]" style={{ fontVariationSettings: "'FILL' 1", fontSize: '28px' }}>warning</span>
                            <div>
                                <div className="font-['JetBrains_Mono'] text-[10px] text-[#b9cacb] uppercase tracking-widest mb-1">REENTRANCY DETECTED</div>
                                <div className="font-['Geist'] text-[16px] font-bold text-[#ffb4ab]">Critical Severity</div>
                            </div>
                        </div>

                        <div className="absolute -right-4 md:-right-8 bottom-[20%] glass-modal bg-[#10131a]/50 px-6 py-3.5 rounded-xl flex items-center gap-3 z-30 border border-[#00f0ff]/30 shadow-2xl">
                            <span className="material-symbols-outlined text-[#00f0ff]" style={{ fontVariationSettings: "'FILL' 1", fontSize: '24px' }}>check_circle</span>
                            <span className="font-['JetBrains_Mono'] text-[15px] font-medium text-[#e1e2eb]">Audit Passed</span>
                        </div>
                    </div>
                </section>

                {/* Curriculum Preview - Bento Grid */}
                <section className="mt-8 relative z-10">
                    <div className="flex justify-between items-end mb-8">
                        <div>
                            <h2 className="font-['Sora'] text-[32px] leading-[40px] font-semibold text-[#dbfcff]">Curriculum Matrix</h2>
                            <p className="font-['Geist'] text-[16px] leading-[24px] text-[#b9cacb] mt-2">Progressive security tiers for every skill level.</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-4 md:grid-cols-12 gap-4 md:gap-6">

                        {/* Novice Card */}
                        <div className="col-span-4 md:col-span-4 glass-panel rounded-xl p-6 flex flex-col gap-4 group cursor-pointer transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1 bg-[#32353c]"></div>
                            <div className="flex justify-between items-start relative z-10">
                                <div className="bg-[#32353c]/50 p-3 rounded-lg text-[#b9cacb] group-hover:text-[#dbfcff] transition-colors">
                                    <span className="material-symbols-outlined" style={{ fontSize: '30px' }}>school</span>
                                </div>
                                <span className="font-['JetBrains_Mono'] text-[12px] text-[#b9cacb] border border-[#3b494b]/30 px-2 py-1 rounded-full">Lvl 1</span>
                            </div>
                            <h3 className="font-['Sora'] text-[24px] leading-[32px] font-semibold text-[#e1e2eb] mt-2 relative z-10">Novice</h3>
                            <p className="font-['JetBrains_Mono'] text-[14px] leading-[20px] font-medium tracking-[0.05em] text-[#00dbe9] -mt-3 relative z-10">Blockchain Basics</p>
                            <p className="font-['Geist'] text-[14px] text-[#b9cacb] flex-grow relative z-10">
                                Foundational concepts of distributed ledgers, EVM architecture, and basic solidity syntax required for secure development.
                            </p>
                            <div className="border-t border-[#3b494b]/30 pt-4 mt-2 flex justify-between items-center text-sm relative z-10">
                                <span className="text-[#b9cacb]">4 Modules</span>
                                <span className="text-[#dbfcff] flex items-center gap-1 group-hover:gap-2 transition-all">Explore <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>arrow_forward</span></span>
                            </div>
                        </div>

                        {/* Guardian Card */}
                        <div className="col-span-4 md:col-span-4 glass-modal rounded-xl p-6 flex flex-col gap-4 group cursor-pointer transition-all duration-300 hover:-translate-y-2 relative overflow-hidden ring-1 ring-[#00f0ff]/50">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00f0ff] to-[#7df4ff]"></div>
                            <div className="flex justify-between items-start relative z-10">
                                <div className="bg-[#00f0ff]/20 p-3 rounded-lg text-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                                    <span className="material-symbols-outlined" style={{ fontSize: '30px' }}>security</span>
                                </div>
                                <span className="font-['JetBrains_Mono'] text-[12px] text-[#00f0ff] border border-[#00f0ff]/50 bg-[#00f0ff]/10 px-2 py-1 rounded-full">Lvl 2</span>
                            </div>
                            <h3 className="font-['Sora'] text-[24px] leading-[32px] font-semibold text-[#00f0ff] mt-2 relative z-10">Guardian</h3>
                            <p className="font-['JetBrains_Mono'] text-[14px] leading-[20px] font-medium tracking-[0.05em] text-[#dbfcff] -mt-3 relative z-10">Vulnerability Identification</p>
                            <p className="font-['Geist'] text-[14px] text-[#b9cacb] flex-grow relative z-10">
                                Learn to spot common attack vectors, reentrancy loops, integer overflows, and malicious token contracts in the wild.
                            </p>
                            <div className="border-t border-[#3b494b]/30 pt-4 mt-2 flex justify-between items-center text-sm relative z-10">
                                <span className="text-[#b9cacb]">8 Modules</span>
                                <span className="text-[#00f0ff] flex items-center gap-1 group-hover:gap-2 transition-all">Explore <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>arrow_forward</span></span>
                            </div>
                        </div>

                        {/* Master Card */}
                        <div className="col-span-4 md:col-span-4 glass-panel rounded-xl p-6 flex flex-col gap-4 group cursor-pointer transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1 bg-[#b600f8]"></div>
                            <div className="flex justify-between items-start relative z-10">
                                <div className="bg-[#b600f8]/20 p-3 rounded-lg text-[#ebb2ff] group-hover:text-[#f8d8ff] transition-colors">
                                    <span className="material-symbols-outlined" style={{ fontSize: '30px' }}>hub</span>
                                </div>
                                <span className="font-['JetBrains_Mono'] text-[12px] text-[#ebb2ff] border border-[#ebb2ff]/30 px-2 py-1 rounded-full">Lvl 3</span>
                            </div>
                            <h3 className="font-['Sora'] text-[24px] leading-[32px] font-semibold text-[#e1e2eb] mt-2 relative z-10">Master</h3>
                            <p className="font-['JetBrains_Mono'] text-[14px] leading-[20px] font-medium tracking-[0.05em] text-[#ebb2ff] -mt-3 relative z-10">Deep Logic Exploits</p>
                            <p className="font-['Geist'] text-[14px] text-[#b9cacb] flex-grow relative z-10">
                                Advanced flash loan manipulation, oracle attacks, and complex defi composability risks. Become a certified Forensic Analyst.
                            </p>
                            <div className="border-t border-[#3b494b]/30 pt-4 mt-2 flex justify-between items-center text-sm relative z-10">
                                <span className="text-[#b9cacb]">12 Modules</span>
                                <span className="text-[#ebb2ff] flex items-center gap-1 group-hover:gap-2 transition-all">Explore <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>arrow_forward</span></span>
                            </div>
                        </div>

                        {/* Data Stream Visual Element spanning bottom */}
                        <div className="col-span-4 md:col-span-12 glass-panel rounded-xl p-4 mt-4 h-32 overflow-hidden relative">
                            <div className="absolute top-2 left-4 font-['JetBrains_Mono'] text-[12px] text-[#849495] font-bold uppercase tracking-widest z-10">LIVE AUDIT FEED</div>
                            <div className="mt-6 font-['JetBrains_Mono'] text-[10px] sm:text-[12px] text-[#b9cacb] opacity-50 space-y-2 relative z-10">
                                {streamLogs.map((log) => (
                                    <div key={log.id}>
                                        [{log.time}] {log.action} {log.hash1} {'->'} {log.hash2} :{' '}
                                        {log.isSuccess ? (
                                            <span className="text-[#00f0ff]">SUCCESS</span>
                                        ) : (
                                            <span className="text-[#ffb4ab]">REVERT</span>
                                        )}
                                    </div>
                                ))}
                            </div>
                            <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-[#10131a]/80 to-transparent pointer-events-none z-20"></div>
                        </div>
                    </div>
                </section>

                {/* Instructor Credentials */}
                <section className="mt-8 relative z-10">
                    <h2 className="font-['Sora'] text-[32px] leading-[40px] font-semibold text-[#dbfcff] text-center mb-12">Learn from the Elite</h2>
                    <div className="grid grid-cols-4 md:grid-cols-12 gap-4 md:gap-6 justify-center">

                        {/* Instructor 1 */}
                        <div className="col-span-4 md:col-start-3 md:col-span-4 glass-panel rounded-xl p-6 text-center flex flex-col items-center">
                            <div className="relative w-24 h-24 mb-4 z-10">
                                <img
                                    alt="Neural Architect Profile"
                                    className="w-full h-full rounded-full object-cover border-2 border-[#00f0ff] p-1"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvZoKeEbHP--x8guLtBGUWT6YTXdc-p3C9dE6CQhNh_cv7axAllho5d0UpDbDzFQJV7EH4dAGIfzvOC09rFT7Y6zyJtiYARUZN8EXWLwc9XDuDoFE4PHUrK3-7RIGk901pONGLFRZ9dkKSUVmWPkhoW4ipcJYdm6cVMFEN8VAKe0IG9sRATblRIvBQpG0FI6ft8SGJ3X5WVCkNI-_bZTGO1-dVWqRlf1gcDVwoEqSn_lu-WNYvWP9m2Rb2Zt1Id1sruFhtsKAwuyNQ"
                                />
                                <span className="absolute bottom-1 right-1 w-4 h-4 bg-[#00f0ff] rounded-full border-2 border-[#10131a] shadow-[0_0_8px_rgba(0,240,255,1)]"></span>
                            </div>
                            <h4 className="font-['Sora'] text-[24px] leading-[32px] font-semibold text-[#e1e2eb] relative z-10">Dr. Elias Vance</h4>
                            <p className="font-['JetBrains_Mono'] text-[14px] leading-[20px] tracking-[0.05em] font-medium text-[#00dbe9] mb-4 relative z-10">Neural Architect</p>
                            <p className="font-['Geist'] text-[14px] text-[#b9cacb] relative z-10">Former lead auditor at major protocols. Specializes in EVM opcodes and formal verification.</p>
                            <div className="mt-4 flex gap-2 relative z-10">
                                <span className="bg-[#32353c]/50 text-[12px] px-2 py-1 rounded font-['JetBrains_Mono'] border border-[#3b494b]/30 text-[#b9cacb]">150+ Audits</span>
                                <span className="bg-[#32353c]/50 text-[12px] px-2 py-1 rounded font-['JetBrains_Mono'] border border-[#3b494b]/30 text-[#b9cacb]">DeFi</span>
                            </div>
                        </div>

                        {/* Instructor 2 */}
                        <div className="col-span-4 md:col-span-4 glass-panel rounded-xl p-6 text-center flex flex-col items-center">
                            <div className="relative w-24 h-24 mb-4 z-10">
                                <img
                                    alt="Forensic Analyst Profile"
                                    className="w-full h-full rounded-full object-cover border-2 border-[#ebb2ff] p-1"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBB95DL5M6O8H4MpFVdhxjDubmBzVFjmuAjqg1gbQsgJde0NkFayagtkR3SdxRxZN194lh7IXNyWA6yBsH4YvdgqmvcqS9i4LLafvqTyI9ab65CpcRd4l2DYrOFASLZhi5KYUiAnyQ7N9qeP3-hbN0rPHr1AskBAjtThAuf1Pq2pWWYwkJgE0ngvDOHLutfOaI0CzkoyhM5eRueami8Ld6q-uAjtfX5FWueldGr3Tn5Gq-bzL2__uXj_vmPcKq8sEBkMpNFiYhk9yX"
                                />
                                <span className="absolute bottom-1 right-1 w-4 h-4 bg-[#ebb2ff] rounded-full border-2 border-[#10131a] shadow-[0_0_8px_rgba(235,178,255,1)]"></span>
                            </div>
                            <h4 className="font-['Sora'] text-[24px] leading-[32px] font-semibold text-[#e1e2eb] relative z-10">Sarah Chen</h4>
                            <p className="font-['JetBrains_Mono'] text-[14px] leading-[20px] tracking-[0.05em] font-medium text-[#ebb2ff] mb-4 relative z-10">Forensic Analyst</p>
                            <p className="font-['Geist'] text-[14px] text-[#b9cacb] relative z-10">Whitehat hacker who recovered $50M in the Nexus exploit. Expert in post-mortem analysis.</p>
                            <div className="mt-4 flex gap-2 relative z-10">
                                <span className="bg-[#32353c]/50 text-[12px] px-2 py-1 rounded font-['JetBrains_Mono'] border border-[#3b494b]/30 text-[#b9cacb]">Whitehat</span>
                                <span className="bg-[#32353c]/50 text-[12px] px-2 py-1 rounded font-['JetBrains_Mono'] border border-[#3b494b]/30 text-[#b9cacb]">Exploit Logic</span>
                            </div>
                        </div>

                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="mx-auto mt-auto flex w-full max-w-[1280px] flex-col items-center justify-between border-t border-white/5 bg-transparent px-4 py-8 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] text-[#00dbe9] md:flex-row md:px-12 z-20">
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

export default TradingTerminal;
