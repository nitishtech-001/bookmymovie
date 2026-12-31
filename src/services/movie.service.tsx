import { apiClient } from "@/lib/apiClient";
import {Movie} from "@/lib/movieType"
import {toast} from "react-toastify"
import {apiMovieGetResponse, MovieInfo, apiMoviePostResponse} from "@/lib/responseType"

export const movieService = {
    getMovie : async (limit:number)=>{
        try{
            const response:apiMovieGetResponse = await apiClient(`/getmovies?limit=${limit}`)
            console.log(response)
            if(!Array.isArray(response)){
                toast.error(response?.error )
                throw new Error("Invalid Response : it should be of type array")
            }
            return response
        }catch(error){
            console.error("Movies Fetch Error:: ", error)
            throw new Error("Invalid may be no movie listed..")
        }
    },
    getMovieById: (id:string)=>{
        apiClient(`/getmovie/${id}`)
    },
    addMovie: async (movies: Movie[]): Promise<MovieInfo[]> =>{
        try{
            const res: apiMoviePostResponse = await apiClient(`/addmovies`,{
                method: "POST",
                body: JSON.stringify(movies)
            })
            if("error" in res){
                toast.error(res.error)
                return []
            }
            toast.success(`${res.message}, ${res.count} movie added`)
            return res.data
        }catch(error){
            console.error("Add Movie Error :: ", error)
            toast.error("Try again later")
            return []
        }
    }
}

