export default function Footer() {
    return (
        <footer className="border-t border-(--border) bg-(--bg-secondary) px-6 py-14">
            <div className="mx-auto max-w-7xl">
                <div className="grid gap-12 text-center md:grid-cols-3 md:text-left">
                    <div className="mx-auto md:mx-0">
                        <div
                            className="flex items-baseline justify-center text-2xl font-bold md:justify-start"
                            style={{ fontFamily: "Satoshi, Inter, sans-serif" }}
                        >
                            <span className="text-(--text-primary)">
                                Corelato
                            </span>
                            <span className="ml-0.5 text-[1.6rem] leading-none text-(--primary-600)">
                                .
                            </span>
                        </div>

                        <p className="mt-4 max-w-xs text-sm leading-7 text-(--text-secondary)">
                            A calmer, more connected workspace for learning.
                        </p>
                    </div>

                    <div>
                        <p className="text-sm font-semibold text-(--text-primary)">
                            Navigation
                        </p>

                        <div className="mt-4 flex flex-col gap-3 text-sm text-(--text-secondary)">
                            <a href="#features" className="transition-colors hover:text-(--primary-500)">
                                Features
                            </a>
                            <a href="#vision" className="transition-colors hover:text-(--primary-500)">
                                Vision
                            </a>
                            <a href="#waitlist" className="transition-colors hover:text-(--primary-500)">
                                Waitlist
                            </a>
                        </div>
                    </div>

                    <div>
                        <p className="text-sm font-semibold text-(--text-primary)">
                            Contact
                        </p>

                        <div className="mt-4 flex flex-col gap-3 text-sm text-(--text-secondary)">
                            <a
                                href="mailto:hello@corelato.com"
                                className="transition-colors hover:text-(--primary-500)"
                            >
                                hello@corelato.com
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-12 border-t border-(--border) pt-6 text-center text-sm text-(--text-muted)">
                    <p>© 2026 Corelato. All rights reserved.</p>
                    <p className="mt-2">Under construction.</p>
                </div>
            </div>
        </footer>
    );
}