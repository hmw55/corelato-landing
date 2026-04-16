"use client";

import { useState } from "react";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);
    const toggleMenu = () => setMenuOpen((prev) => !prev);

    const navLinkClass =
        "text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--primary-500)]";

    const mobileLinkClass =
        "text-center text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--primary-500)]";

    return (
        <header className="sticky top-0 z-50 border-b border-(--border) bg-[rgba(15,15,16,0.88)] backdrop-blur">
        <nav
            aria-label="Primary Navigation"
            className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6"
        >
            <a
            href="#top"
            onClick={closeMenu}
            className="group flex items-baseline text-2xl font-bold transition-colors"
            style={{ fontFamily: "Satoshi, Inter, sans-serif" }}
            >
                <span className="text-(--text-primary) transition-colors group-hover:text-(--primary-600)">
                    Corelato
                </span>
                <span className="ml-0.5 text-[1.6rem] leading-none text-(--primary-600) transition-colors group-hover:text-(--text-primary)">
                    .
                </span>
            </a>

            <div className="hidden items-center gap-8 md:flex">
                <a href="#features" className={navLinkClass}>
                    Features
                </a>
                <a href="#vision" className={navLinkClass}>
                    Vision
                </a>
                <a href="#waitlist" className={navLinkClass}>
                    Waitlist
                </a>
                <a href="#founder-story" className={navLinkClass}>
                    Founder Story
                </a>
            </div>

            <div className="hidden items-center md:flex">
                <a
                    href="#waitlist"
                    className="rounded-md bg-(--primary-600) px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-(--primary-700) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--primary-500)"
                >
                    Join waitlist
                </a>
            </div>

            <div className="flex items-center gap-3 md:hidden">
                <a
                    href="#waitlist"
                    className="rounded-md bg-(--primary-600) px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-(--primary-700)"
                >
                    Join waitlist
                </a>

                <button
                    type="button"
                    onClick={toggleMenu}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-menu"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-(--border) bg-(--bg-secondary) text-(--text-primary) transition-colors hover:bg-(--bg-tertiary) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--primary-500)"
                >
                    <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>

                    <div className="relative h-4 w-5">
                    <span
                        className={`absolute left-0 block h-0.5 w-5 bg-current transition-all duration-200 ${
                        menuOpen ? "top-1.5 rotate-45" : "top-0"
                        }`}
                    />
                    <span
                        className={`absolute left-0 top-1.5 block h-0.5 w-5 bg-current transition-all duration-200 ${
                        menuOpen ? "opacity-0" : "opacity-100"
                        }`}
                    />
                    <span
                        className={`absolute left-0 block h-0.5 w-5 bg-current transition-all duration-200 ${
                        menuOpen ? "top-1.5 -rotate-45" : "top-3"
                        }`}
                    />
                    </div>
                </button>
            </div>
        </nav>

        {menuOpen && (
            <div
                id="mobile-menu"
                className="border-t border-(--border) bg-(--bg-primary) md:hidden"
            >
            <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-5 px-4 py-6 sm:px-6">
                <a
                    href="#features"
                    onClick={closeMenu}
                    className={mobileLinkClass}
                >
                    Features
                </a>

                <a
                    href="#vision"
                    onClick={closeMenu}
                    className={mobileLinkClass}
                >
                    Vision
                </a>

                <a
                    href="#waitlist"
                    onClick={closeMenu}
                    className={mobileLinkClass}
                >
                    Waitlist
                </a>

                <a
                    href="#founder-story"
                    onClick={closeMenu}
                    className={mobileLinkClass}
                >
                    Founder Story
                </a>

                <div className="mt-1 pt-2">
                    <a
                            href="#waitlist"
                            onClick={closeMenu}
                            className="inline-flex items-center justify-center rounded-md bg-(--primary-600) px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-(--primary-700)"
                    >
                        Join waitlist
                    </a>
                </div>
            </div>
            </div>
        )}
        </header>
    );
}