export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1020]/80 backdrop-blur">
            <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6">
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-xl bg-white/10" />
                    <span className="text-sm font-semibold tracking-wide text-white">
                        Corelato
                    </span>
                </div>

                <nav className="hidden items-center gap-8 md:flex">
                    <a 
                        href="#features" 
                        className="text-sm text-slate-300 transition hover:text-white"
                    >
                            Features
                    </a>
                    <a 
                        href="#vision" 
                        className="text-sm text-slate-300 transition hover:text-white"
                    >
                        Vision
                    </a>
                    <a 
                        href="#waitlist" 
                        className="text-sm text-slate-300 transition hover:text-white"
                    >
                        Waitlist
                    </a>
                    <a 
                        href="#waitlist" 
                        className="rounded-full border border-white/10 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-200"
                    >
                        Join Waitlist
                    </a>                    
                </nav>
            </div>
        </header>
    );
}