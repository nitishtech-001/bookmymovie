export interface Movie {
    title: string;
    posterUrl: string;
    rating: string;
    votes: string;
    genres: string[];
    languages: string[];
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
    languages: string;
    certificate: string;
    isPromoted: boolean;
    description: string;
    isCollapsed: boolean;
}