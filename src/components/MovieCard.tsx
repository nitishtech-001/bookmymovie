
export interface Movie {
    id: string;
    title: string;
    posterUrl: string;
    rating: string;      // e.g., "8.9/10"
    votes: string;       // e.g., "45.2K Votes"
    genres: string[];    // e.g., ["Action", "Thriller"]
    language?: string;   // e.g., "Hindi"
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
            className="group w-56 cursor-pointer select-none flex flex-col"
        >
            {/* Poster Container (2:3 Aspect Ratio like BookMyShow) */}
            <div className="relative aspect-2/3 w-full overflow-hidden rounded-lg bg-gray-900 shadow-md">
                <img
                    src={movie.posterUrl}
                    alt={movie.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {/* Optional Promoted Tag */}
                {movie.isPromoted && (
                    <span className="absolute right-2 top-2 rounded bg-rose-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow">
                        Promoted
                    </span>
                )}

                {/* Bottom Dark Bar for Rating & Votes */}
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black/90 px-3 py-2 text-xs text-white backdrop-blur-xs">
                    <div className="flex items-center gap-1.5 font-semibold">
                        <span className="text-rose-500 text-sm">★</span>
                        <span>{movie.rating}</span>
                    </div>
                    <span className="text-gray-300">{movie.votes}</span>
                </div>
            </div>

            {/* Movie Details Below Banner */}
            <div className="mt-2.5 flex flex-col gap-0.5">
                <h3 className="line-clamp-1 text-base font-bold text-gray-900 group-hover:text-rose-600 transition-colors">
                    {movie.title}
                </h3>
                <p className="line-clamp-1 text-sm text-gray-500">
                    {movie.genres.join('/')}
                </p>
                {movie.language && (
                    <p className="text-xs text-gray-400">{movie.language}</p>
                )}
            </div>
        </div>
    );
}

