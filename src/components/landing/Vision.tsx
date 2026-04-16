export default function Vision() {
    return (
        <section
            id="vision"
            className="border-t border-(--border) bg-(--bg-primary) px-6 py-24 md:py-28"
        >
            <div className="mx-auto max-w-7xl">
                <div className="mx-auto mb-14 max-w-3xl text-center">
                    <p className="mb-4 text-sm font-medium text-(--primary-500)">
                        Why Corelato exists
                    </p>

                    <h2 className="text-4xl font-black tracking-tight text-(--text-primary) md:text-5xl">
                        Learning today is scattered.
                        <br />
                        Corelato is building something better.
                    </h2>

                    <p className="mt-5 text-lg leading-8 text-(--text-secondary)">
                        Notes end up in one app, flashcards in another, and progress is
                        often hard to see. Corelato is being built to bring learning into
                        one clear workspace — where planning, studying, reviewing, and
                        progress all work together.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
                    <article className="h-full w-full max-w-md lg:max-w-sm rounded-3xl border border-(--border) bg-(--bg-secondary) p-6 text-center transition-all hover:border-(--primary-500)/50 hover:-translate-y-1">
                        <div className="mb-4 mx-auto h-3 w-3 rounded-full bg-(--primary-500)" />
                        <h3 className="text-xl font-bold text-(--text-primary)">
                            Real workflows
                        </h3>
                        <p className="mt-3 text-base leading-7 text-(--text-secondary)">
                            Built for how people actually learn across courses,
                            certifications, and personal study goals.
                        </p>
                    </article>

                    <article className="h-full w-full max-w-md lg:max-w-sm rounded-3xl border border-(--border) bg-(--bg-secondary) p-6 text-center transition-all hover:border-(--primary-500)/50 hover:-translate-y-1">
                        <div className="mb-4 mx-auto h-3 w-3 rounded-full bg-(--primary-500)" />
                        <h3 className="text-xl font-bold text-(--text-primary)">
                            Less friction
                        </h3>
                        <p className="mt-3 text-base leading-7 text-(--text-secondary)">
                            Fewer scattered tools, fewer context switches, and a calmer way
                            to stay organized.
                        </p>
                    </article>

                    <article className="h-full w-full max-w-md lg:max-w-sm rounded-3xl border border-(--border) bg-(--bg-secondary) p-6 text-center transition-all hover:border-(--primary-500)/50 hover:-translate-y-1 sm:col-span-2 lg:col-span-1">
                        <div className="mb-4 mx-auto h-3 w-3 rounded-full bg-(--primary-500)" />
                        <h3 className="text-xl font-bold text-(--text-primary)">
                            Built to grow
                        </h3>
                        <p className="mt-3 text-base leading-7 text-(--text-secondary)">
                            Designed to support everything from one class or cert to a full
                            long-term learning system.
                        </p>
                    </article>
                </div>
            </div>
        </section>
    );
}