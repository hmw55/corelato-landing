import {
    BookOpen, 
    NotebookPen,
    Layers,
    ChartColumn,
    TimerReset,
    Route,
} from "lucide-react";

const features = [
    {
        icon: BookOpen,
        title: "Courses & learning paths",
        description:
            "Track classes, certifications, and personal learning goals in one organized workspace.",
    },
    {
        icon: NotebookPen,
        title: "Public and private notes",
        description:
            "Keep study notes, reference material, and personal notes structured and easy to return to.",
    },
    {
        icon: Layers,
        title: "Flashcards",
        description:
            "Review important concepts without splitting your study workflow across multiple tools.",
    },
    {
        icon: TimerReset,
        title: "Study sessions",
        description: 
            "Log focused study time and build a more consistent learning routine over time.",
    },
    {
        icon: ChartColumn,
        title: "Progress tracking",
        description:
            "See what is completed, in progress, and planned so your learning always feels visible.",
    },
    {
        icon: Route,
        title: "One connected workspace",
        description:
            "Bring notes, flashcards, study planning, and progress together instead of scattering them across apps.",
    },
];

export default function Features() {
    return (
        <section 
            className="border-t border-(--border) bg-(--bg-secondary) px-6 py-24 md:py-28" 
            id="features"
        >
            <div className="mx-auto max-w-7xl">
                <div className="mx-auto mb-14 max-w-3xl text-center">
                    <p className="mb-4 text-sm font-medium text-(--primary-500)">
                        What Corelato is building
                    </p>

                    <h2 className="text-4xl font-black tracking-tight text-(--text-primary) md:text-5xl">
                        A calmer, more connected way to learn
                    </h2>

                    <p className="mt-5 text-lg leading-8 text-(--text-secondary)">
                        Corelato is designed to help you organize your learning in one place — from 
                        notes and flashcards to study sessions, course planning, and progress tracking.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3 justify-items-center">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <article 
                                key={feature.title}
                                className="h-full w-full max-w-md lg:max-w-sm rounded-3xl border border-(--border) bg-(--bg-primary) p-6 text-center transition-all hover:border-(--primary-500)/50 hover:-translate-y-1"
                            >
                                <div className="mb-5 mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-(--bg-tertiary) text-(--primary-500)">
                                    <Icon size={22} />
                                </div>

                                <h3 className="text-xl font-bold text-(--text-primary)">
                                    {feature.title}
                                </h3>

                                <p className="mt-3 text-base leading-7 text-(--text-secondary)">
                                    {feature.description}
                                </p>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}