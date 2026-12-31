interface movieInfo {
    _id : string;
    title: string;
    certificate: string;
    description?: string;
    genres: string[];
    languages: string[];
    isPromoted?: boolean;
    posterUrl: string;
    rating: string;
    __v? : number;
    createdAt: string;
    updatedAt: string;
}

export type apiMovieResponse = movieInfo[] | { error : string}