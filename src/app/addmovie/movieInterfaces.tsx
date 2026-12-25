export interface Movie {
    id: number;
    title: string;
    posterUrl: string;
    rating: string;
    votes: string;
    genres: string[];
    language: string;
    certificate: string;
    isPromoted?: boolean;
    description: string;
}

export interface MovieDraft {
    tempId: string;
    title: string;
    posterUrl: string;
    rating: string;
    votes: string;
    genresInput: string;
    language: string;
    certificate: string;
    isPromoted: boolean;
    description: string;
    isCollapsed: boolean;
}

export interface AddMovieProps {
    onAddMovies?: (newMovies: Movie[]) => void;
    initialNextId?: number;
}
