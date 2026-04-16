export default function Hero() {
    return (
        <section className="relative overflow-hidden px-6 pb-24 pt-20">
            <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
                <div className="max-w-2xl">
                    <p className="mb-6 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                        Under construction • Built for modern learners
                    </p>

                    <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                        Everything you need to learn, all in one calm workspace.
                    </h1>

                    <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                        Corelato brings notes, flashcards, study sessions, progress tracking, 
                        and learning tools together for students, certification seekers, 
                        professionals, and lifelong learners. 
                    </p>

                    <div className="mt-10 flex flex-wrap items-center gap-4">
                        <a 
                            href="#waitlist" 
                            className="rounded-full bg-[#5b8cff] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                        >
                            Join the waitlist
                        </a>

                        <a 
                            href="#features" 
                            className="rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/5"
                        >
                            See what's coming
                        </a>
                    </div>
                </div>

                <div className="relative">
                    <div className="rounded-[32px] border border-white/10 bg-white/10 bg-white/5 p-4 shadow-2xl shadow-black/30">
                        <div className="rounded-[24px] border border-white/10 bg-[#12192b] p-6">
                            <div>
                                <p className="text-sm text-slate-400">Learning dashboard</p>
                                <h2 className="text-xl font-semibold text-white">Overview</h2>
                            </div>
                            <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                                In progress
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                <p className="text-sm text-slate-400">Study streak</p>
                                <p className="mt-2 text-3xl font-semibold text-white">12 days</p>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                <p className="text-sm text-slate-400">Sessions this week</p>
                                <p className="mt-2 text-3xl font-semibold text-white">8</p>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:col-span-2">
                                <p className="text-sm text-slate-400">Current focus</p>
                                <p className="mt-2 text-lg font-medium text-white">
                                    Notes, flashcards, and study planning in one view
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}