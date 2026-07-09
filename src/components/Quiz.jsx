import { useState } from 'react';
import { Link } from 'react-router-dom';

const answers = [
    { key: 'A', text: 'Integer Overflow in the withdrawal calculation.' },
    { key: 'B', text: 'Reentrancy attack via low-level call before state update.' },
    { key: 'C', text: 'Front-running vulnerability due to public visibility.' },
    { key: 'D', text: 'Incorrect use of `msg.sender` in a delegated context.' }
];

function Icon({ children, className = '' }) {
    return <span aria-hidden="true" className={`material-symbols-outlined ${className}`}>{children}</span>;
}

function GlassPanel({ children, className = '' }) {
    return <div className={`border border-white/[0.08] bg-[#111225]/40 backdrop-blur-[24px] ${className}`}>{children}</div>;
}

export default function Quiz({ embedded = false }) {
    const [selectedAnswer, setSelectedAnswer] = useState('');
    const [submitted, setSubmitted] = useState(false);

    function submitAnswer() {
        if (selectedAnswer) setSubmitted(true);
    }

    return (
        <div className="relative z-10 flex w-full flex-1 flex-col font-['Manrope'] text-[#e1e0fb] selection:bg-[#00f0ff] selection:text-[#006970]">
            <main className="relative flex w-full flex-1 flex-col items-center px-4 py-8 md:px-12 md:py-12">
                <div className="pointer-events-none fixed inset-0 z-0">
                    <div className="absolute -right-[10%] -top-[10%] h-[500px] w-[500px] rounded-full bg-[#00f0ff]/20 blur-[120px]" />
                    <div className="absolute -bottom-[10%] -left-[10%] h-[600px] w-[600px] rounded-full bg-[#cf5cff]/20 blur-[150px]" />
                    <div
                        className="absolute inset-0 opacity-[0.03]"
                        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBiERvxRuMxT7jZDHbgcofqeaY54ItzKJiXdcq0IxagMpFCiKAnZW912Lt6WYYQMzsYPpxgqmMGROfLfcq0BP66Z6H2v1GBcTKwPHeIxi7fbEs_siVIkmKhcacebDfUzguyNumgH--tAOVS5o8g5nfJvU_H5dZrKS5OEJLAeXuIi4cI0RwKE4lOLd4p13UhJMuTnW-Z9qRISh4Ewn_gwC4A2DiZxbh4d6UguPFMIr0ERowP_Iu6LhOhAkiEvWOZ9xmOFp8PhsOKTfH-')" }}
                    />
                </div>

                <div className="relative z-10 mb-10 flex w-full max-w-5xl items-center justify-between">
                    <div className="flex flex-col">
                        <h2 className="font-['Space_Grotesk'] text-[32px] leading-[38.4px] font-semibold tracking-tight text-[#dbfcff]">Crypto Security 101</h2>
                        <div className="mt-1 flex items-center gap-2">
                            <div className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
                            <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-[0.1em] text-cyan-400 uppercase">Final Assessment Phase</span>
                        </div>
                    </div>
                    <GlassPanel className="flex items-center gap-3 rounded-full border-cyan-500/30 px-6 py-3">
                        <Icon className="text-cyan-400">timer</Icon>
                        <span className="font-['Space_Grotesk'] text-[24px] leading-[28.8px] font-medium tracking-[0.05em] text-cyan-400">14:52</span>
                    </GlassPanel>
                </div>

                <GlassPanel className="relative z-10 w-full max-w-5xl overflow-hidden rounded-3xl p-10 shadow-2xl">
                    <div className="mb-12">
                        <div className="mb-4 flex items-end justify-between">
                            <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-[0.1em] text-slate-400 uppercase">Assessment Progress</span>
                            <span className="font-['Space_Grotesk'] text-[24px] leading-[28.8px] font-medium tracking-[0.05em] text-[#dbfcff]">Question 8 <span className="text-lg text-slate-500">/ 10</span></span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                            <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500" />
                        </div>
                    </div>

                    <div className="space-y-8">
                        <h1 className="font-['Space_Grotesk'] text-[32px] leading-snug font-semibold tracking-[-0.01em] text-white">
                            Identify the primary risk factor in the provided smart contract snippet.
                        </h1>

                        <div className="relative rounded-2xl border border-white/10 bg-[#0b0c1f]/80 p-6 font-mono">
                            <div className="absolute right-4 top-4 flex gap-2">
                                <div className="h-2.5 w-2.5 rounded-full bg-red-500/50" />
                                <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/50" />
                                <div className="h-2.5 w-2.5 rounded-full bg-green-500/50" />
                            </div>
                            <pre className="overflow-x-auto font-mono text-sm leading-relaxed text-cyan-100"><code><span className="text-[#ecb2ff]">function</span> <span className="text-[#00f0ff]">withdrawBalance</span>() <span className="text-[#ecb2ff]">public</span> {'{\n'}    uint amountToWithdraw = userBalances[msg.sender];{'\n'}    <span className="text-slate-500">// Vulnerable operation below</span>{'\n'}    (bool success, ) = msg.sender.<span className="text-[#00f0ff]">call</span>{'{'}value: amountToWithdraw{'}'}(<span className="text-[#ffb1c3]">&quot;&quot;</span>);{'\n'}    <span className="text-[#ffb4ab]">require</span>(success);{'\n'}    userBalances[msg.sender] = <span className="text-[#00f0ff]">0</span>;{'\n'}{'}'}</code></pre>
                            <div className="absolute bottom-4 right-6 font-['Space_Grotesk'] text-[10px] font-semibold tracking-widest text-slate-600 uppercase">Solidity v0.8.0</div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            {answers.map((answer) => {
                                const selected = selectedAnswer === answer.key;
                                return (
                                    <button
                                        className={`group relative overflow-hidden rounded-2xl border p-6 text-left backdrop-blur-[24px] transition-all ${selected
                                            ? 'border-cyan-400/70 bg-cyan-500/10 shadow-[0_0_15px_rgba(0,219,233,0.3)]'
                                            : 'border-white/5 bg-[#111225]/40 hover:border-[#00dbe9]/50 hover:shadow-[0_0_15px_rgba(0,219,233,0.3)]'
                                            }`}
                                        key={answer.key}
                                        onClick={() => {
                                            setSelectedAnswer(answer.key);
                                            setSubmitted(false);
                                        }}
                                        type="button"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-sm transition-colors ${selected ? 'border-cyan-400/50 bg-cyan-500/20 text-cyan-400' : 'border-white/10 bg-white/5 text-slate-400 group-hover:bg-cyan-500/20 group-hover:text-cyan-400'
                                                }`}>{answer.key}</div>
                                            <p className={`text-[16px] leading-[25.6px] transition-colors ${selected ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>{answer.text}</p>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">
                            <a className="flex items-center gap-2 font-['Space_Grotesk'] text-xs font-semibold tracking-[0.1em] text-slate-500 transition-colors hover:text-white" href="#">
                                <Icon className="!text-sm">skip_next</Icon>
                                SKIP FOR NOW
                            </a>
                            <div className="flex w-full items-center gap-4 md:w-auto">
                                <button className="w-full rounded-xl border border-white/10 bg-transparent px-8 py-4 font-['Space_Grotesk'] text-xs font-semibold text-white transition-all hover:bg-white/5 md:w-auto" type="button">PREVIOUS</button>
                                <button
                                    className={`w-full rounded-xl px-12 py-4 font-['Space_Grotesk'] text-xs font-bold transition-all active:scale-95 md:w-auto ${submitted
                                        ? 'bg-green-400 text-green-950 shadow-[0_0_20px_rgba(74,222,128,0.4)]'
                                        : 'bg-[#00f0ff] text-[#006970] shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(0,240,255,0.6)]'
                                        }`}
                                    onClick={submitAnswer}
                                    type="button"
                                >
                                    {submitted ? 'ANSWER SUBMITTED' : 'SUBMIT ANSWER'}
                                </button>
                            </div>
                        </div>
                    </div>
                </GlassPanel>

                <div className="relative z-10 mt-8 grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
                    <GlassPanel className="flex items-center gap-4 rounded-2xl border-white/5 p-5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-500/10"><Icon className="text-cyan-400">lightbulb</Icon></div>
                        <div>
                            <p className="font-['Space_Grotesk'] text-[10px] font-semibold text-slate-500 uppercase">Tip</p>
                            <p className="text-xs text-slate-300">Look for state changes after external calls.</p>
                        </div>
                    </GlassPanel>
                    <GlassPanel className="flex items-center justify-between rounded-2xl border-white/5 p-5 md:col-span-2">
                        <div className="flex items-center gap-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#cf5cff]/10"><Icon className="text-[#ecb2ff]">bolt</Icon></div>
                            <div>
                                <p className="font-['Space_Grotesk'] text-[10px] font-semibold text-slate-500 uppercase">Security Streak</p>
                                <p className="text-xs text-slate-300">You&apos;ve answered 7 questions correctly in a row. Keep the momentum!</p>
                            </div>
                        </div>
                        <div className="flex -space-x-2">
                            {['bg-cyan-500', 'bg-cyan-600', 'bg-cyan-700'].map((color) => <div className={`h-6 w-6 rounded-full border border-slate-900 ${color}`} key={color} />)}
                        </div>
                    </GlassPanel>
                </div>
            </main>

        </div>
    );
}
