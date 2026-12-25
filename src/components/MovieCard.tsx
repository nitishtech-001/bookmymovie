import Image from "next/image";

export interface Movie {
    id: string;
    title: string;
    posterUrl: string;
    rating: string;       // e.g., "8.9/10"
    votes: string;        // e.g., "45.2K Votes"
    genres: string[];     // e.g., ["Action", "Thriller"]
    language?: string;    // e.g., "Hindi"
    certificate?: string; // e.g., "UA"
    isPromoted?: boolean;
}

interface MovieCardProps {
    movie: Movie;
    onSelect?: (id: string) => void;
}

export default function MovieCard({ movie, onSelect }: MovieCardProps) {
    return (
        <div
            onClick={() => onSelect?.(movie.id)}

            className="group relative flex w-32 sm:w-54 md:w-48 lg:min-w-64 max-w-1/2 sm:max-w-1/3 md:max-w-1/4  cursor-pointer select-none flex-col rounded-xl border border-zinc-200/80 bg-white p-1 sm:p-2.5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-rose-500/40 hover:shadow-xl hover:shadow-rose-500/10 dark:border-zinc-800 dark:bg-zinc-900/90 dark:shadow-none dark:hover:border-rose-500/50 dark:hover:shadow-2xl dark:hover:shadow-rose-500/15 sm:min-w-1/5 mb-5 mx-auto"
        >
            {/* Poster Container (2:3 Aspect Ratio) */}
            <div className="relative aspect-2/3 w-full overflow-hidden rounded-xl bg-zinc-200 dark:bg-zinc-800">
                <Image
                    fill
                    unoptimized
                    src={movie.posterUrl}
                    alt={movie.title}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-fit transition-transform duration-500 ease-out group-hover:scale-105"
                />


                {/* Subtle Dark Gradient Overlay for Bottom Readability */}
                <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/20 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Top Badges Row */}
                <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between">
                    {movie.certificate ? (
                        <span className="rounded-md border border-white/25 bg-black/50 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-white backdrop-blur-md">
                            {movie.certificate}
                        </span>
                    ) : (
                        <span />
                    )}

                    {movie.isPromoted && (
                        <span className="rounded-md bg-linear-to-r from-rose-600 to-pink-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
                            Promoted
                        </span>
                    )}
                </div>

                {/* Bottom Rating & Votes Strip */}
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-3 py-2.5 text-xs text-white">
                    <div className="flex items-center gap-1.5 font-bold">
                        <span className="text-sm text-rose-500 drop-shadow">★</span>
                        <span>{movie.rating}</span>
                    </div>
                    <span className="font-medium text-zinc-300">{movie.votes}</span>
                </div>
            </div>

            {/* Movie Details Below Banner */}
            <div className="mt-3 flex flex-1 flex-col justify-between px-1 pb-1">
                <div>
                    <h3 className="line-clamp-1 text-base font-bold tracking-tight text-zinc-900 transition-colors group-hover:text-rose-600 dark:text-zinc-100 dark:group-hover:text-rose-400">
                        {movie.title}
                    </h3>

                    {/* Genre Pills */}
                    <div className="mt-1.5 flex flex-wrap gap-1">
                        {movie.genres.slice(0, 3).map((genre) => (
                            <span
                                key={genre}
                                className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                            >
                                {genre}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Language & Hover Action Hint */}
                <div className="mt-2.5 flex items-center justify-between border-t border-zinc-100 pt-2 dark:border-zinc-800/80">
                    <span className="line-clamp-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        {movie.language || 'Hindi'}
                    </span>
                    <span className="text-xs font-semibold text-rose-600 opacity-0 transition-opacity duration-200 group-hover:opacity-100 dark:text-rose-400">
                        Book →
                    </span>
                </div>
            </div>
        </div>
    );
}
