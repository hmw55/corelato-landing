"use client";

import { useState } from "react";

const LOOPS_FORM_ID = "cmo1zc6vi0i5n0i0k16mwqxdd";
const LOOPS_FORM_ENDPOINT = `https://app.loops.so/api/newsletter-form/cmo1zc6vi0i5n0i0k16mwqxdd`;

export default function Waitlist() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [message, setMessage] = useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!email.trim()) return;

        setStatus("loading");
        setMessage("");

        try {
            const body = new URLSearchParams({
                email,
                userGroup: "Waitlist",
                source: "Corelato Landing Page",
            });

            const response = await fetch(LOOPS_FORM_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: body.toString(),
            });

            if (!response.ok) {
                throw new Error("Failed");
            }

            setStatus("success");
            setMessage("You’re in! We'll keep you posted on previews, updates, and early access.");
            setEmail("");
        } catch {
            setStatus("error");
            setMessage("We couldn't join the waitlist just now. Please try again.");
        }
    }

    return (
        <section
            id="waitlist"
            className="border-t border-(--border) bg-(--bg-secondary) px-6 py-24 md:py-28"
        >
        <div className="mx-auto max-w-4xl">
            <div className="rounded-3xl border border-(--border) bg-(--bg-primary) p-8 text-center md:p-12">
            <p className="mb-4 text-sm font-medium text-(--primary-500)">
                Early access
            </p>

            <h2 className="text-4xl font-black tracking-tight text-(--text-primary) md:text-5xl">
                Be first to experience Corelato.
            </h2>

            <p className="mt-5 text-lg leading-8 text-(--text-secondary)">
                Join the waitlist for launch updates, previews, beta opportunities,
                and early access as Corelato grows.
            </p>

            <form
                onSubmit={handleSubmit}
                className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center"
            >
                <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === "loading"}
                    className="h-14 w-full rounded-full border border-(--border) bg-(--bg-secondary) px-6 text-(--text-primary) outline-none transition-all placeholder:text-(--text-muted) focus:border-(--primary-500) disabled:opacity-60 sm:max-w-md"
                />

                <button
                    type="submit"
                    disabled={status === "loading"}
                    className="h-14 rounded-full bg-(--primary-500) px-8 font-semibold text-white transition-all hover:bg-(--primary-600) disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {status === "loading" ? "Joining..." : "Join Waitlist"}
                </button>
            </form>

            {message ? (
                <div className="mt-6 rounded-2xl border border-(--border) bg-(--bg-secondary) px-6 py-4 text-sm text-(--text-primary)">
                    {message}
                </div>
            ) : null}

            <p className="mt-5 text-sm text-(--text-muted)">
                No spam. Just thoughtful updates, early access, and beta invites.
            </p>
            </div>
        </div>
        </section>
    );
}