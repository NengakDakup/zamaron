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

export default function Certificate() {
    return (
        <div className="flex min-h-screen flex-col bg-[#0b0e14] font-['Geist'] text-[#e1e2eb]">
            <main className="relative mx-auto flex flex-1 w-full max-w-[1344px] flex-col items-center justify-center overflow-hidden px-8 py-12 bg-[radial-gradient(circle_at_50%_50%,#1d1e32_0%,transparent_100%)]">
                <div className="pointer-events-none absolute inset-0 opacity-20">
                    <div className="absolute left-[15%] top-[10%] h-64 w-64 rounded-full bg-[#00f0ff]/20 blur-[120px]" />
                    <div className="absolute bottom-[20%] right-[10%] h-96 w-96 rounded-full bg-[#cf5cff]/10 blur-[150px]" />
                </div>

                <section className="relative flex aspect-[1.618/1] max-h-[800px] w-full flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-12 shadow-[0_0_30px_rgba(0,240,255,0.15)] backdrop-blur-[40px]">
                    <div className="flex items-start justify-between">
                        <div className="flex flex-col gap-2">
                            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text font-['Space_Grotesk'] text-[32px] leading-[38.4px] font-semibold tracking-[-0.01em] text-transparent">
                                ZAMARON ACADEMY
                            </span>
                            <div className="flex items-center gap-3">
                                <Icon filled className="text-[#00f0ff]">verified_user</Icon>
                                <span className="font-['Space_Grotesk'] text-xs leading-none font-semibold tracking-[0.2em] text-[#b9cacb] uppercase">
                                    Institutional Grade Certification
                                </span>
                            </div>
                        </div>

                        <div className="relative flex h-32 w-32 items-center justify-center">
                            <div className="absolute inset-0 animate-pulse rounded-full border border-white/20 bg-gradient-to-tr from-cyan-400/20 via-purple-500/20 to-cyan-400/20" />
                            <div className="absolute inset-2 rounded-full border border-dashed border-cyan-400/40" />
                            <div className="relative z-10 flex flex-col items-center">
                                <Icon filled className="!text-4xl text-[#dbfcff]">security</Icon>
                                <span className="mt-1 text-center font-['Space_Grotesk'] text-[8px] leading-tight font-semibold tracking-[0.1em] text-[#00dbe9]">
                                    GENESIS<br />SHIELD
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col items-center gap-6 text-center">
                        <div className="space-y-2">
                            <h1 className="font-['Space_Grotesk'] text-[48px] leading-none font-bold tracking-tight text-[#dbfcff]">
                                CERTIFICATE OF COMPLETION
                            </h1>
                            <p className="text-[16px] leading-[25.6px] text-[#b9cacb] italic">
                                This is to verify that the elite operative has mastered the digital frontier
                            </p>
                        </div>

                        <div className="py-4">
                            <span className="font-['Space_Grotesk'] text-[64px] leading-none font-bold tracking-tight text-[#00f0ff] [text-shadow:0_0_10px_rgba(0,240,255,0.5)]">
                                Alex
                            </span>
                            <div className="mt-4 h-px w-full bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
                        </div>

                        <div className="flex flex-col items-center gap-4">
                            <h2 className="font-['Space_Grotesk'] text-[32px] leading-[38.4px] font-semibold tracking-[-0.01em] text-[#ecb2ff]">
                                Crypto Security 101
                            </h2>
                            <div className="flex items-center gap-3 rounded-full border border-white/10 bg-[#323348]/40 px-6 py-2 backdrop-blur-md">
                                <Icon className="!text-xl text-[#ecb2ff]">psychology</Icon>
                                <span className="font-['Space_Grotesk'] text-xs leading-none font-semibold tracking-[0.1em] text-[#ecb2ff]">
                                    NEURAL AI CERTIFIED
                                </span>
                                <div className="h-1.5 w-1.5 animate-ping rounded-full bg-[#cf5cff]" />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 items-end gap-8 border-t border-white/5 pt-8">
                        <div className="flex flex-col gap-4">
                            <div className="flex h-12 items-center justify-start overflow-hidden">
                                <img
                                    alt="Lead security auditor signature"
                                    className="max-h-12 max-w-full object-contain object-left brightness-200 opacity-80"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQa6lqj7wQa_XEbTXtHvhagjlDGiS6Qh-YixdU_DKZpqi_v7yf4STXXl0mo7zqywK5BUSG7X3lXzeAR0OSQPVjnogeCypjKrnYBATI5-baS99tLcgp5CVT6gchAwNueQTh6Wcb2e7dZMPyxoH3VAyCrtLLgf-o9RtVqX-rYCs-xqhVUFkfGLNOJcZGyHdbt_EDBo1gGKwV5i07H2QYkxqUoGnZ2ftU31b3AMMW-7NBfAs3NziN6pCqfGrlhAliBWvYdMwsJKgsxUAV"
                                />
                            </div>
                            <div className="h-px w-full bg-white/20" />
                            <div className="flex flex-col">
                                <span className="font-['Space_Grotesk'] text-xs leading-none font-semibold tracking-[0.1em]">LEAD SECURITY AUDITOR</span>
                                <span className="font-['Space_Grotesk'] text-[10px] tracking-[0.1em] text-[#b9cacb]">ZAMARON PROTOCOL COMMAND</span>
                            </div>
                        </div>

                        <div className="flex flex-col items-center gap-2">
                            <div className="flex w-full flex-col gap-1 rounded-lg border border-white/5 bg-[#191a2d] px-4 py-3">
                                <div className="flex items-center justify-between font-['Space_Grotesk'] text-[10px] font-semibold tracking-[0.1em] text-[#b9cacb]">
                                    <span>VERIFICATION HASH</span>
                                    <Icon className="!text-xs">link</Icon>
                                </div>
                                <span className="truncate font-mono text-sm font-medium tracking-[0.05em] text-[#00f0ff]">0x7F4B2C9E...82D1A19</span>
                                <div className="mt-2 flex items-center justify-between font-['Space_Grotesk'] text-[10px] font-semibold tracking-[0.1em] text-[#b9cacb]">
                                    <span>UNIQUE CERTIFICATE ID</span>
                                    <span>#ZMRN-2024-8892</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col items-end gap-4">
                            <div className="flex h-12 items-center justify-end overflow-hidden">
                                <img
                                    alt="AI mentor signature"
                                    className="max-h-12 max-w-full object-contain object-right brightness-200 opacity-80"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDf4wPEFPaZyCj__GY6Wxrg82gpM2bdGG5eLIA1s2sPu4ONPkZClUf3-HvB4wrYaXPlOdMf7kJfoWr7rBqngflBwR3s6NVksgVJRKrU3wf2lf2EPojgJTUIqJxGxLfeROrDbfn70Y_ph_4f4iX4Xd0Vwl7s1BfWmlrbwIc_PiA8JKWqg0AMsu8fRsvdw91xxnukhsG1n_bTZ5apAsJB2_hyEaZmgYtnCVrh0v0MpLhIa8uy_HgcMM_RyF5AeQmm19bL3H4JOuzxJA8j"
                                />
                            </div>
                            <div className="h-px w-full bg-white/20" />
                            <div className="flex flex-col items-end">
                                <span className="font-['Space_Grotesk'] text-xs leading-none font-semibold tracking-[0.1em]">AI MENTOR</span>
                                <span className="font-['Space_Grotesk'] text-[10px] tracking-[0.1em] text-[#b9cacb]">NEURAL INTERFACE SYSTEM</span>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="relative z-10 mt-12 flex gap-6">
                    <button className="group flex items-center gap-3 rounded-lg border border-white/10 bg-[#27283d]/40 px-8 py-3 transition-all hover:bg-[#323348]">
                        <Icon className="text-[#00f0ff] transition-transform group-hover:scale-110">download</Icon>
                        <span className="font-['Space_Grotesk'] text-xs leading-none font-semibold tracking-[0.1em]">DOWNLOAD PDF</span>
                    </button>
                    <button className="flex items-center gap-3 rounded-lg bg-[#00f0ff] px-8 py-3 text-[#006970] transition-all hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]">
                        <Icon>share</Icon>
                        <span className="font-['Space_Grotesk'] text-xs leading-none font-semibold tracking-[0.1em]">SHARE CREDENTIAL</span>
                    </button>
                </div>
            </main>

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
}
