export default function FounderStory() {
    return (
        <section 
            id="founder-story" 
            className="border-t border-(--border) bg(--bg-primary) px-6 py-24 md:py-28"
        >
            <div className="mx-auto max-w-4xl text-center">
                <p className="mb-4 text-sm font-medium text-(--primary-500)">
                    From the founder
                </p>

                <h2 className="text-4xl font-black tracking-tight text-(--text-primary) md:text-5xl">
                    Why I started building Corelato
                </h2>

                <div className="mt-8 space-y-6 text-lg leading-8 text-(--text-secondary)">
                    <p>
                        Corelato started as my Software Engineering Capstone project. I had the idea 
                        from a frustration I kept running into in my own learning: everything was scattered. 
                        Notes lived in one place, flashcards in another, progress was hard to see, and staying 
                        organized often meant stitching together too many different tools.
                    </p>

                    <p>
                        I wanted a workspace that felt calmer, more connected, and more supportive of how people 
                        actually learn — whether that means classes, certifications, personal study, or long-term 
                        growth. Corelato is my attempt to build that kind of system.
                    </p>
                </div>
            </div>
        </section>
    );
}