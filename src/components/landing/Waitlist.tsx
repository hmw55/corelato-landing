"use client";

import { useState } from "react";

export default function Waitlist() {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        // temp local success state until Loop is connected
        setSubmitted(true);
        setEmail("");
    }

    return (
        <section 
            id="waitlist" 
            className="border-t border-(--border) bg-(--bg-secondary) px-6 py-24 md:py-28"
        >
            <div className="mx-auto max-w-4xl">
                <div className="rounded-3xl border border-(--border) bg-(--bg-primary) p-8 md:p-12 text-center">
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

                    {!submitted ? (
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
                                className="h-14 w-full rounded-full border border-(--border) bg-(--bg-secondary) px-6 text-(--text-primary) outline-none transition-all placeholder:text-(--text-muted) focus:border-(--primary-500) sm:max-w-md"
                            />

                            <button
                                type="submit"
                                className="h-14 rounded-full bg-(--primary-500) px-8 font-semibold text-white transition-all hover:bg-(--primary-600)"
                            >
                                Join Waitlist
                            </button>
                        </form>
                    ) : (
                        <div className="mt-10 rounded-2xl border border-(--border) bg-(--bg-secondary) px-6 py-5 text-(--text-primary)">
                            You're on the list. We'll keep you updated.
                        </div>
                    )}

                    <p className="mt-5 text-sm text-(--text-muted)">
                        No spam. Just thoughful updates.
                    </p>
                </div>
            </div>
        </section>
    );
}