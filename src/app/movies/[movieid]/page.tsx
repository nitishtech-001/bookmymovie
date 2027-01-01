import { Suspense } from "react"
import MovieIdLoading from "./loading"

type props = {
    params: Promise<{movieid:string}>
}

export default function MoviePage({params}: props){
    
    return (
        <Suspense fallback={<MovieIdLoading />}>

            <MovieIdLoading  />
        </Suspense>
    )
}

async function MoviePageContent({params}: props){
    const movieid = (await params).movieid
    return (
        <div>
            <h2>Movie deatils is below</h2>
            <p>Movie id is {movieid} and this is the page where you can find all details of the movie thank you</p>
        </div>
    )
}