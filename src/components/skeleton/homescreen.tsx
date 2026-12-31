
export default function HomeScreen() {
    const skeletonCount = 10;
    return (
        <div className="min-h-screen bg-neutral-950 px-4 py-6 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[1600px]">
                {/* Grid: 2 on mobile, 3 on tablet, 4 on laptop, 5 on desktop (matches screenshot) */}
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                    {Array.from({ length: skeletonCount }).map((_, i) => (
                        <div
                            key={i}
                            className="animate-pulse rounded-xl border border-neutral-800 bg-neutral-900 p-3 shadow-sm"
                        >
                            {/* Poster area */}
                            <div className="relative mb-3 aspect-2/3 w-full overflow-hidden rounded-lg bg-neutral-800">
                                {/* Top-left rating badge placeholder */}
                                <div className="absolute left-2 top-2 h-6 w-8 rounded bg-neutral-700/80" />

                                {/* Top-right "PROMOTED" badge on every other card, like your screenshot */}
                                {i % 2 === 0 && (
                                    <div className="absolute right-2 top-2 h-5 w-16 rounded-full bg-pink-500/30" />
                                )}

                                {/* Bottom-left star + rating score */}
                                <div className="absolute bottom-2 left-2 flex items-center gap-1.5">
                                    <div className="h-3 w-3 rounded-full bg-pink-500/50" />
                                    <div className="h-3 w-10 rounded bg-neutral-700" />
                                </div>
                            </div>

                            {/* Movie title */}
                            <div className="mb-2 h-4 w-3/4 rounded bg-neutral-700" />

                            {/* Genre pills */}
                            <div className="mb-3 flex flex-wrap gap-1.5">
                                <div className="h-5 w-12 rounded-md bg-neutral-800" />
                                <div className="h-5 w-10 rounded-md bg-neutral-800" />
                                <div className="h-5 w-14 rounded-md bg-neutral-800" />
                            </div>

                            {/* Divider */}
                            <div className="mb-2 h-px w-full bg-neutral-800" />

                            {/* Language footer (e.g. "Hindi") */}
                            <div className="h-3 w-12 rounded bg-neutral-800" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}