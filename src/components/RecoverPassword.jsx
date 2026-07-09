import { useState } from 'react';

function Icon({ children, className = '', filled = false, weight = 400 }) {
    return (
        <span
            aria-hidden="true"
            className={`material-symbols-outlined ${className}`}
            style={{ fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' ${weight}, 'GRAD' 0, 'opsz' 24` }}
        >
            {children}
        </span>
    );
}

export default function RecoverPassword() {
    const [recoveryId, setRecoveryId] = useState('');
    const [focused, setFocused] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();
        if (recoveryId.trim()) setSubmitted(true);
    }

    return (
        <div className="relative h-screen w-full overflow-x-hidden overflow-y-auto bg-[#10131a] bg-[radial-gradient(circle_at_15%_50%,rgba(0,240,255,0.03)_0%,transparent_50%),radial-gradient(circle_at_85%_30%,rgba(235,178,255,0.03)_0%,transparent_50%)] font-['Geist'] text-[#e1e2eb] antialiased selection:bg-[#00f0ff] selection:text-[#006970]">
            <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] opacity-[0.15]" />

            <header className="fixed top-0 z-50 flex w-full items-center justify-between border-b border-white/10 bg-transparent px-4 py-4 text-[#00dbe9] backdrop-blur-md md:px-12">
                <div className="font-['Sora'] text-[32px] leading-10 font-bold tracking-tight">Zamaron</div>
                <button className="flex scale-95 items-center gap-2 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] text-[#b9cacb] transition-all hover:brightness-125 active:scale-90" type="button">
                    Support
                </button>
            </header>

            <main className="relative z-10 flex min-h-[calc(100vh-121px)] flex-grow items-center justify-center px-4 py-32">
                <div className="relative w-full max-w-md overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.03] p-8 shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[20px] md:p-12">
                    <div className="pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent bg-gradient-to-br from-white/10 via-transparent to-[#00f0ff]/5 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude]" />
                    <div className="pointer-events-none absolute -right-[100px] -top-[100px] h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.08)_0%,transparent_70%)]" />

                    <div className="relative z-10 mb-10 text-center">
                        <Icon className="mb-4 !text-4xl text-[#00dbe9]" weight={300}>lock_reset</Icon>
                        <h1 className="mb-3 font-['Sora'] text-[32px] leading-10 font-semibold text-[#e1e2eb]">Recover Access</h1>
                        <p className="text-[16px] leading-6 text-[#b9cacb]">Enter your registered email or Admin ID to receive a secure reset link.</p>
                    </div>

                    <form className="relative z-10 space-y-6" onSubmit={handleSubmit}>
                        <div className="space-y-2">
                            <label className="block font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] text-[#b9cacb]" htmlFor="recovery-id">Email Address or ID</label>
                            <div className={`flex items-center rounded-lg border bg-[#10131a]/60 px-4 py-3 transition-all duration-300 ${
                                focused
                                    ? 'border-[#00dbe9] bg-[#10131a]/80 shadow-[0_0_15px_rgba(0,219,233,0.1)]'
                                    : 'border-white/10'
                            }`}>
                                <Icon className={`mr-3 transition-colors ${focused || recoveryId ? 'text-[#00dbe9]' : 'text-[#849495]'}`} weight={300}>badge</Icon>
                                <input
                                    className="w-full border-none bg-transparent p-0 text-[16px] leading-6 text-[#e1e2eb] outline-none placeholder:text-[#849495] focus:ring-0"
                                    id="recovery-id"
                                    onBlur={() => setFocused(false)}
                                    onChange={(event) => {
                                        setRecoveryId(event.target.value);
                                        setSubmitted(false);
                                    }}
                                    onFocus={() => setFocused(true)}
                                    placeholder="admin@zamaron.io"
                                    required
                                    type="text"
                                    value={recoveryId}
                                />
                            </div>
                        </div>

                        <button className={`relative mt-8 flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg border py-4 font-['Sora'] text-[24px] leading-8 font-bold transition-all duration-300 ${
                            submitted
                                ? 'border-green-400/50 bg-green-400 text-green-950 shadow-[0_0_20px_rgba(74,222,128,0.35)]'
                                : 'border-[#00f0ff]/50 bg-[#00dbe9]/80 text-[#00363a] hover:bg-[#00dbe9] hover:brightness-120 hover:shadow-[0_0_20px_rgba(0,240,255,0.4),inset_0_0_10px_rgba(255,255,255,0.3)]'
                        }`} type="submit">
                            <span>{submitted ? 'Recovery Link Sent' : 'Send Recovery Link'}</span>
                            <Icon filled weight={600}>{submitted ? 'check_circle' : 'arrow_forward'}</Icon>
                        </button>
                    </form>

                    <div className="relative z-10 mt-8 border-t border-white/5 pt-6 text-center">
                        <a className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] text-[#b9cacb] transition-colors hover:text-[#00dbe9]" href="#">
                            <Icon className="!text-sm">arrow_back</Icon>
                            Back to Login
                        </a>
                    </div>
                </div>
            </main>

            <footer className="relative z-10 mx-auto mt-auto flex w-full max-w-[1280px] flex-col items-center justify-between border-t border-white/5 bg-transparent px-4 py-8 font-['JetBrains_Mono'] text-[14px] leading-5 tracking-[0.05em] text-[#b9cacb] md:flex-row">
                <div className="mb-4 font-['Sora'] text-[24px] leading-8 font-semibold text-[#dbfcff] md:mb-0">Zamaron</div>
                <div className="mb-4 flex flex-wrap justify-center gap-6 md:mb-0">
                    {['Privacy Policy', 'Terms of Service', 'Security Audit'].map((link) => (
                        <a key={link} className="opacity-80 transition-colors hover:text-[#00f0ff] hover:opacity-100" href="#">{link}</a>
                    ))}
                </div>
                <div className="text-center opacity-60">© 2024 Zamaron. Secure Blockchain Intelligence.</div>
            </footer>
        </div>
    );
}
