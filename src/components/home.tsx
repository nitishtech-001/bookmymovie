"use client"

import MovieCard from "@/components/MovieCard"
import { useEffect, useState } from "react";
import { movieService } from "@/services/movie.service"
import { MovieInfo } from "@/lib/responseType";

export default function page() {
    const { getMovie } = movieService
    const [fetchMovies, setFetchMovies] = useState<MovieInfo[]>([])
    // FIX 1
    useEffect(() => {
        let cancelled = false;

        const getmovie = async () => {
            try {
                const movies: MovieInfo[] = await getMovie(40);
                if (!cancelled) setFetchMovies(movies ?? []);
            } catch (err) {
                console.error(err);
                if (!cancelled) setFetchMovies([]);
            }
        }


        if (fetchMovies.length == 0) {
            getmovie()
        }


        return () => { cancelled = true; };
    }, []);

    const handleMovieSelect = () => {
        console.log("Movie is clicked")
    }

    return (
        <div >
            <div className="flex flex-wrap ">
                {fetchMovies && fetchMovies.map((movie, id) => (
                    <MovieCard key={id} movie={movie} onSelect={handleMovieSelect} />
                ))}
            </div>
        </div>
    )
}
