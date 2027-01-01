
import { Star, Ticket, Play } from "lucide-react";

export default function MovieDetailSkeleton() {
    return (
        <div className="min-h-screen bg-neutral-50 transition-colors dark:bg-neutral-950 animate-pulse">

            {/* ---- Hero / banner ---- */}
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                <div className="flex flex-col gap-6 p-5 sm:flex-row sm:p-6">
                    {/* Poster */}
                    <div className="mx-auto aspect-2/3 w-40 shrink-0 rounded-xl bg-neutral-200 dark:bg-neutral-800 sm:mx-0 sm:w-48" />

                    {/* Details */}
                    <div className="flex flex-1 flex-col justify-between gap-4">
                        <div className="space-y-3">
                            {/* Title */}
                            <div className="h-7 w-3/4 rounded bg-neutral-300 dark:bg-neutral-700 sm:h-8" />
                            {/* Meta line: certificate · genres · language */}
                            <div className="flex flex-wrap gap-2">
                                <div className="h-5 w-10 rounded bg-neutral-200 dark:bg-neutral-800" />
                                <div className="h-5 w-16 rounded bg-neutral-200 dark:bg-neutral-800" />
                                <div className="h-5 w-20 rounded bg-neutral-200 dark:bg-neutral-800" />
                            </div>
                            {/* Rating row */}
                            <div className="flex items-center gap-2 pt-1">
                                <Star className="h-4 w-4 fill-pink-500 text-pink-500 opacity-60" />
                                <div className="h-4 w-12 rounded bg-neutral-300 dark:bg-neutral-700" />
                                <div className="h-3 w-24 rounded bg-neutral-200 dark:bg-neutral-800" />
                            </div>
                            {/* Synopsis lines */}
                            <div className="space-y-2 pt-2">
                                <div className="h-3 w-full rounded bg-neutral-200 dark:bg-neutral-800" />
                                <div className="h-3 w-11/12 rounded bg-neutral-200 dark:bg-neutral-800" />
                                <div className="h-3 w-2/3 rounded bg-neutral-200 dark:bg-neutral-800" />
                            </div>
                        </div>

                        {/* CTA buttons */}
                        <div className="flex flex-wrap gap-3 pt-2">
                            <div className="inline-flex h-11 w-36 items-center justify-center gap-2 rounded-lg bg-pink-200 dark:bg-pink-500/30">
                                <Ticket className="h-4 w-4 text-pink-600 dark:text-pink-300 opacity-70" />
                                <div className="h-3 w-16 rounded bg-pink-300 dark:bg-pink-500/40" />
                            </div>
                            <div className="inline-flex h-11 w-32 items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800">
                                <Play className="h-4 w-4 text-neutral-500 dark:text-neutral-400 opacity-70" />
                                <div className="h-3 w-14 rounded bg-neutral-300 dark:bg-neutral-700" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs strip (About | Cast | Crew | Reviews) */}
                <div className="flex gap-6 border-t border-neutral-200 px-5 py-3 dark:border-neutral-800 sm:px-6">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div
                            key={i}
                            className={`h-4 rounded ${i === 0
                                ? "w-12 bg-pink-300 dark:bg-pink-500/40"
                                : "w-10 bg-neutral-200 dark:bg-neutral-800"
                                }`}
                        />
                    ))}
                </div>
            </div>

            {/* ---- About section ---- */}
            <section className="mt-8 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900 sm:p-6">
                <div className="mb-4 h-5 w-24 rounded bg-neutral-300 dark:bg-neutral-700" />
                <div className="space-y-2">
                    <div className="h-3 w-full rounded bg-neutral-200 dark:bg-neutral-800" />
                    <div className="h-3 w-10/12 rounded bg-neutral-200 dark:bg-neutral-800" />
                    <div className="h-3 w-8/12 rounded bg-neutral-200 dark:bg-neutral-800" />
                </div>
            </section>

            {/* ---- Cast section ---- */}
            <section className="mt-6 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900 sm:p-6">
                <div className="mb-4 h-5 w-16 rounded bg-neutral-300 dark:bg-neutral-700" />
                <div className="flex gap-4 overflow-hidden">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="flex w-24 shrink-0 flex-col items-center gap-2">
                            <div className="h-20 w-20 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                            <div className="h-3 w-16 rounded bg-neutral-200 dark:bg-neutral-800" />
                            <div className="h-2.5 w-12 rounded bg-neutral-200 dark:bg-neutral-800" />
                        </div>
                    ))}
                </div>
            </section>

            {/* ---- Crew / Reviews placeholder ---- */}
            <section className="mt-6 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900 sm:p-6">
                <div className="mb-4 h-5 w-20 rounded bg-neutral-300 dark:bg-neutral-700" />
                <div className="space-y-4">
                    {Array.from({ length: 2 }).map((_, i) => (
                        <div key={i} className="flex gap-3">
                            <div className="h-10 w-10 shrink-0 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                            <div className="flex-1 space-y-2">
                                <div className="h-3 w-32 rounded bg-neutral-200 dark:bg-neutral-800" />
                                <div className="h-3 w-full rounded bg-neutral-200 dark:bg-neutral-800" />
                                <div className="h-3 w-3/4 rounded bg-neutral-200 dark:bg-neutral-800" />
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
