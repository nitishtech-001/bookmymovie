import { Star } from "lucide-react";

export default function MovieGridSkeleton() {
    const cards = 10;
    return (
        <div className="min-h-screen bg-neutral-50 px-4 py-6 transition-colors dark:bg-neutral-950 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[1600px] animate-pulse">
                {/* Header bar placeholder */}
                <div className="mb-6 flex items-center justify-between">
                    <div className="h-7 w-40 rounded-md bg-neutral-200 dark:bg-neutral-800" />
                    <div className="hidden h-9 w-48 rounded-lg bg-neutral-200 dark:bg-neutral-800 sm:block" />
                </div>

                {/* Card grid */}
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                    {Array.from({ length: cards }).map((_, i) => (
                        <div
                            key={i}
                            className="rounded-xl border border-neutral-200 bg-white p-3 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
                        >
                            {/* Poster */}
                            <div className="relative mb-3 aspect-2/3 w-full overflow-hidden rounded-lg bg-neutral-200 dark:bg-neutral-800">
                                {/* Top-left certificate */}
                                <div className="absolute left-2 top-2 h-6 w-8 rounded bg-neutral-300 dark:bg-neutral-700" />
                                {/* Top-right promoted pill */}
                                {i % 2 === 0 && (
                                    <div className="absolute right-2 top-2 h-5 w-16 rounded-full bg-pink-200 dark:bg-pink-500/30" />
                                )}
                                {/* Bottom-left rating */}
                                <div className="absolute bottom-2 left-2 flex items-center gap-1.5">
                                    <Star className="h-3 w-3 fill-pink-500 text-pink-500 opacity-60" />
                                    <div className="h-3 w-10 rounded bg-neutral-300 dark:bg-neutral-700" />
                                </div>
                            </div>

                            {/* Title */}
                            <div className="mb-2 h-4 w-3/4 rounded bg-neutral-300 dark:bg-neutral-700" />

                            {/* Genres */}
                            <div className="mb-3 flex flex-wrap gap-1.5">
                                <div className="h-5 w-12 rounded-md bg-neutral-200 dark:bg-neutral-800" />
                                <div className="h-5 w-10 rounded-md bg-neutral-200 dark:bg-neutral-800" />
                                <div className="h-5 w-14 rounded-md bg-neutral-200 dark:bg-neutral-800" />
                            </div>

                            {/* Divider + language */}
                            <div className="mb-2 h-px w-full bg-neutral-200 dark:bg-neutral-800" />
                            <div className="h-3 w-12 rounded bg-neutral-200 dark:bg-neutral-800" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}