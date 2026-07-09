import { Link } from 'react-router-dom';

export default function MainHeader({ buttonText = "Log In", onButtonClick }) {
    return (
        <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-6 md:px-8 h-20 max-w-[1280px] left-1/2 -translate-x-1/2 bg-slate-950/40 backdrop-blur-xl border-b border-white/10 shadow-[0_0_20px_rgba(0,240,255,0.1)]">
            <Link to="/" className="text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 font-['Space_Grotesk'] uppercase">
                ZAMARON
            </Link>
            
            <div className="hidden md:flex gap-2 lg:gap-8 items-center font-mono">
                <Link className="text-slate-400 hover:text-[#00f0ff] text-xs font-semibold tracking-wider uppercase px-3 py-2 rounded transition-all" to="/courses">Academy</Link>
                <Link className="text-slate-400 hover:text-[#00f0ff] text-xs font-semibold tracking-wider uppercase px-3 py-2 rounded transition-all" to="/token-analyzer">Token Scanner</Link>
                <Link className="text-slate-400 hover:text-[#00f0ff] text-xs font-semibold tracking-wider uppercase px-3 py-2 rounded transition-all" to="/tx-analyzer">Tx Scanner</Link>
            </div>
            
            <div className="flex items-center gap-4">
                <button 
                    onClick={onButtonClick} 
                    type="button" 
                    className="font-['Space_Grotesk'] text-[12px] font-semibold tracking-[0.1em] uppercase px-6 py-2 rounded-full border border-[#00dbe9] text-[#00dbe9] hover:bg-[#00dbe9] hover:text-[#00363a] transition-all duration-300 shadow-[0_0_20px_rgba(0,219,233,0.3)]"
                >
                    {buttonText}
                </button>
            </div>
        </nav>
    );
}
