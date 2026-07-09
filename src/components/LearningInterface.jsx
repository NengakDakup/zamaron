import { useState } from 'react';

const curriculum = [
    { title: 'Introduction to Nodes', meta: '10 min \u2022 Video', status: 'complete' },
    { title: 'Topology Mapping', meta: '15 min \u2022 Interactive', status: 'complete' },
    { title: 'Analyzing Data Streams', meta: '15 min \u2022 Current Lesson', status: 'active' },
    { title: 'Threat Map Integration', meta: '20 min \u2022 Practical', status: 'locked' }
];

const quizOptions = [
    'It attempts to re-index the payload silently.',
    'It routes the transaction to the Threat Map as suspicious.',
    'It permanently blocks the node IP address.'
];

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

function GlassPanel({ children, className = '' }) {
    return (
        <div className={`relative border border-white/[0.08] bg-white/[0.03] shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-[20px] ${className}`}>
            <div className="pointer-events-none absolute inset-0 rounded-[inherit] border border-white/[0.025]" />
            {children}
        </div>
    );
}

export default function LearningInterface() {
    const [selectedAnswer, setSelectedAnswer] = useState('');
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();
        if (selectedAnswer) setSubmitted(true);
    }

    return (
        <div className="flex min-h-screen w-full flex-col bg-transparent md:flex-row relative z-10">

            <div className="flex min-w-0 flex-1 flex-col">
                <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-8 md:px-12 md:py-12">
                    <div className="mb-6 md:hidden">
                        <h1 className="font-['Sora'] text-[32px] leading-10 font-bold tracking-[-0.01em] text-[#dbfcff]">Node Verification Protocols</h1>
                    </div>

                    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                        <div className="flex flex-col gap-6 lg:col-span-8">
                            <GlassPanel className="group overflow-hidden rounded-xl">
                                <div className="relative aspect-video w-full bg-[#0b0e14]">
                                    <img
                                        alt="Lesson video showing interconnected verification nodes"
                                        className="h-full w-full object-cover opacity-60 mix-blend-luminosity transition-opacity duration-700 group-hover:opacity-80"
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0Gksy4VyjSgOWaZzUDWdCFS7yJdniu653ZI2xrvmH7mi5cDp14jYJLMs-OKC219gKhPaLuuYtTYdeD0ozhW7S-s2BAQdFIdSaMofGphMgcKffwLUqqwhrVhZeJis7-iYxNWRqHneoPcrAXEZ6x2-E7GkEW-WSGkHd-ls0p-9q8sSjGyYk-5xBqEtCzsWVctTOVNiy0G713IUglMcGGNM7wH2Q32LV5OK-sjkdZFSbofOVvdDgUco1Vx_jTfvyPXfFCNs0d1dulcIJ"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#10131a]/90 via-transparent to-transparent" />
                                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                                        <button aria-label="Play lesson" className="pointer-events-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#00f0ff]/40 bg-[#00f0ff]/20 text-[#00f0ff] shadow-[0_0_30px_rgba(0,240,255,0.2)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-[#00f0ff] hover:bg-[#00f0ff]/30" type="button">
                                            <Icon filled className="!text-[40px]">play_arrow</Icon>
                                        </button>
                                    </div>
                                    <div className="absolute bottom-0 left-0 flex w-full translate-y-4 flex-col gap-4 p-6 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                        <div className="mb-2 flex items-center justify-between font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em]">
                                            <span>04:12</span><span>12:45</span>
                                        </div>
                                        <div className="relative h-1.5 w-full cursor-pointer overflow-hidden rounded-full bg-white/10 transition-all hover:h-2">
                                            <div className="absolute left-0 top-0 -z-10 h-full w-1/2 bg-white/20" />
                                            <div className="relative h-full w-1/3 bg-[#00f0ff] shadow-[0_0_15px_#00f0ff]">
                                                <div className="absolute right-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-white shadow-[0_0_8px_#fff]" />
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between pt-2">
                                            <div className="flex items-center gap-4">
                                                <button aria-label="Volume" className="text-white transition-colors hover:text-[#00f0ff]" type="button"><Icon>volume_up</Icon></button>
                                                <button aria-label="Closed captions" className="text-white transition-colors hover:text-[#00f0ff]" type="button"><Icon>closed_caption</Icon></button>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <button aria-label="Player settings" className="text-white transition-colors hover:text-[#00f0ff]" type="button"><Icon>settings</Icon></button>
                                                <button aria-label="Fullscreen" className="text-white transition-colors hover:text-[#00f0ff]" type="button"><Icon>fullscreen</Icon></button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </GlassPanel>

                            <GlassPanel className="rounded-xl p-8 transition-all duration-500 hover:brightness-110">
                                <header className="mb-8 border-b border-white/5 pb-6">
                                    <div className="mb-4 flex items-center gap-2">
                                        <span className="rounded border border-white/10 bg-[#272a31] px-3 py-1 font-['JetBrains_Mono'] text-xs tracking-wider text-[#b9cacb] uppercase">Lesson 03</span>
                                        <span className="h-1 w-1 rounded-full bg-white/20" />
                                        <span className="flex items-center gap-1 font-['JetBrains_Mono'] text-xs text-[#b9cacb]"><Icon className="!text-sm">schedule</Icon>15 min read</span>
                                    </div>
                                    <h2 className="mb-2 font-['Sora'] text-[32px] leading-10 font-semibold">Analyzing Data Streams</h2>
                                    <p className="text-[18px] leading-7 text-[#b9cacb]">Understand how to parse and interpret raw hexagonal streams emitted by verification nodes before they are indexed.</p>
                                </header>
                                <div className="space-y-6 text-[16px] leading-6">
                                    <p>Nodes transmit continuous data packets containing metadata about transaction intent. To successfully identify anomalous patterns, an auditor must first decipher the <strong className="font-medium text-[#00f0ff]">Hex Stream Layout (HSL)</strong>.</p>
                                    <h3 className="mt-10 mb-4 font-['Sora'] text-[24px] leading-8 font-semibold">The Payload Structure</h3>
                                    <p>Every verified packet begins with a standard header, followed by the encrypted payload. Below is a sample extraction of a standard transaction stream emitted by a secure node.</p>
                                    <div className="group relative my-6">
                                        <div className="absolute -inset-0.5 rounded-lg bg-gradient-to-r from-[#00f0ff]/20 to-[#b600f8]/20 opacity-50 blur transition duration-500 group-hover:opacity-100" />
                                        <div className="relative overflow-x-auto rounded-lg border border-white/10 bg-[#0b0e14] p-4">
                                            <div className="mb-3 flex items-center justify-between border-b border-white/5 pb-2">
                                                <span className="font-['JetBrains_Mono'] text-xs text-[#b9cacb]">stream_parser.rs</span>
                                                <button aria-label="Copy code" className="text-[#b9cacb] transition-colors hover:text-[#00f0ff]" type="button"><Icon className="!text-base">content_copy</Icon></button>
                                            </div>
                                            <pre className="font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] text-[#849495]"><code><span className="text-[#ebb2ff]">pub fn</span> <span className="text-[#00f0ff]">parse_node_stream</span>(payload: <span className="text-[#ebb2ff]">&amp;</span>[<span className="text-[#ebb2ff]">u8</span>]) -&gt; Result&lt;StreamData, Error&gt; {'{\n'}    <span className="text-[#ebb2ff]">let</span> header_sig = <span className="text-[#ebb2ff]">&amp;</span>payload[<span className="text-[#7df4ff]">0</span>..<span className="text-[#7df4ff]">4</span>];{'\n'}    <span className="text-[#ebb2ff]">if</span> header_sig != <span className="text-[#7df4ff]">ZMRN_MAGIC_BYTES</span> {'{\n'}        <span className="text-[#ebb2ff]">return</span> Err(Error::InvalidSignature);{'\n'}    {'}\n\n'}    <span className="text-[#b9cacb]">/// Extract the anomalous vector score</span>{'\n'}    <span className="text-[#ebb2ff]">let</span> vector = extract_vector(<span className="text-[#ebb2ff]">&amp;</span>payload[<span className="text-[#7df4ff]">4</span>..<span className="text-[#7df4ff]">36</span>]);{'\n'}    Ok(StreamData {'{'} vector {'}'}){'\n'}{'}'}</code></pre>
                                        </div>
                                    </div>
                                    <p>Notice the <code className="rounded bg-[#00f0ff]/10 px-1.5 py-0.5 text-[#00f0ff]">ZMRN_MAGIC_BYTES</code> verification. If a node fails this check, it immediately flags the surrounding transactions as highly suspicious, routing them to the Threat Map for visual analysis.</p>
                                </div>
                            </GlassPanel>
                        </div>

                        <div className="flex flex-col gap-6 lg:col-span-4">
                            <GlassPanel className="rounded-xl p-6">
                                <h3 className="mb-6 flex items-center gap-2 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-widest text-[#b9cacb] uppercase"><Icon className="!text-lg">format_list_bulleted</Icon>Curriculum</h3>
                                <div className="relative space-y-6 pl-3">
                                    <div className="absolute bottom-4 left-[17px] top-4 w-px bg-white/10" />
                                    {curriculum.map((item) => (
                                        <div
                                            key={item.title}
                                            className={`relative flex items-start gap-4 ${item.status === 'active'
                                                ? '-mx-4 rounded-lg border border-[#00f0ff]/20 bg-[#00f0ff]/5 p-4 shadow-[inset_4px_0_0_#00f0ff]'
                                                : item.status === 'locked' ? 'group opacity-50' : 'group'
                                                }`}
                                        >
                                            <div className={`z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${item.status === 'active'
                                                ? 'border-2 border-[#00f0ff] bg-[#00f0ff]/20 shadow-[0_0_10px_#00f0ff]'
                                                : item.status === 'locked'
                                                    ? 'border border-white/20 bg-transparent'
                                                    : 'border border-white/20 bg-[#272a31] transition-colors group-hover:border-white/40'
                                                }`}>
                                                {item.status === 'active' && <span className="h-2 w-2 rounded-full bg-[#00f0ff]" />}
                                                {item.status === 'complete' && <Icon className="!text-sm font-bold text-[#849495]">check</Icon>}
                                                {item.status === 'locked' && <Icon className="!text-sm text-[#849495]">lock</Icon>}
                                            </div>
                                            <div>
                                                <h4 className={`mb-1 font-['Sora'] text-[16px] leading-tight ${item.status === 'active' ? 'text-[#00f0ff]' : item.status === 'complete' ? 'text-[#b9cacb] line-through decoration-white/20' : 'text-[#b9cacb]'
                                                    }`}>{item.title}</h4>
                                                <span className={`font-['JetBrains_Mono'] text-xs ${item.status === 'active' ? 'text-[#00dbe9]' : 'text-[#849495]'}`}>{item.meta}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </GlassPanel>

                            <GlassPanel className="overflow-hidden rounded-xl p-6">
                                <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-[#b600f8]/20 blur-[50px]" />
                                <div className="relative mb-6 flex items-center justify-between">
                                    <h3 className="flex items-center gap-2 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-widest text-[#b9cacb] uppercase"><Icon className="!text-lg text-[#ebb2ff]">psychology</Icon>Knowledge Check</h3>
                                    <span className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-['JetBrains_Mono'] text-[10px] text-[#b9cacb]">1/3</span>
                                </div>
                                <p className="relative mb-6 font-['Sora'] text-[18px] leading-snug">
                                    If a data stream&apos;s <code className="rounded bg-[#00f0ff]/10 px-1 py-0.5 text-[#00f0ff]">header_sig</code> fails the <code className="rounded bg-[#00f0ff]/10 px-1 py-0.5 text-[#00f0ff]">ZMRN_MAGIC_BYTES</code> verification, what is the immediate protocol response?
                                </p>
                                <form className="relative mb-8 space-y-3" onSubmit={handleSubmit}>
                                    {quizOptions.map((option) => (
                                        <label key={option} className="group relative block cursor-pointer">
                                            <input
                                                checked={selectedAnswer === option}
                                                className="peer sr-only"
                                                name="quiz"
                                                onChange={() => {
                                                    setSelectedAnswer(option);
                                                    setSubmitted(false);
                                                }}
                                                type="radio"
                                            />
                                            <div className="flex w-full items-center gap-4 rounded-lg border border-white/10 bg-[#191c22] p-4 transition-colors group-hover:bg-white/5 peer-checked:border-[#00f0ff] peer-checked:bg-[#00f0ff]/10">
                                                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/30 transition-colors peer-checked:border-[#00f0ff]">
                                                    <div className="h-2.5 w-2.5 scale-0 rounded-full bg-[#00f0ff] transition-transform peer-checked:scale-100" />
                                                </div>
                                                <span className="text-[#b9cacb] transition-colors group-hover:text-[#e1e2eb] peer-checked:text-[#00f0ff]">{option}</span>
                                            </div>
                                        </label>
                                    ))}
                                    <button
                                        className={`group mt-6 flex w-full items-center justify-center gap-2 rounded-lg border border-[#00f0ff]/50 px-4 py-3 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] transition-all duration-300 ${submitted
                                            ? 'bg-[#00f0ff] text-[#006970] shadow-[0_0_20px_#00f0ff]'
                                            : 'bg-[#00f0ff]/10 text-[#00f0ff] hover:bg-[#00f0ff] hover:text-[#006970] hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                                            }`}
                                        type="submit"
                                    >
                                        <span>{submitted ? 'Verified' : 'Submit Analysis'}</span>
                                        <Icon className="!text-lg transition-transform group-hover:translate-x-1">arrow_forward</Icon>
                                    </button>
                                </form>
                            </GlassPanel>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
