export interface MovieInfo {
    _id: string;
    title: string;
    certificate: string;
    description?: string;
    genres: string[];
    languages: string[];
    votes: string;
    isPromoted?: boolean;
    posterUrl: string;
    rating: string;
    __v?: number;
    createdAt: string;
    updatedAt: string;
}

interface responseError {
    error: string
}

interface moviePostResponse {
    message: string;
    count: number;
    data: MovieInfo[]
}


export type apiMovieGetResponse = MovieInfo[] | responseError
export type apiMoviePostResponse = moviePostResponse | responseError