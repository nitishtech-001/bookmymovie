import { apiClient } from "@/lib/apiClient";
import {Movie} from "@/app/addmovie/movieInterfaces"
import {toast} from "react-toastify"
import {apiMovieResponse} from "@/lib/responseType"

export const movieService = {
    getMovie : async (limit:number)=>{
        try{
            const response:apiMovieResponse = await apiClient(`/getmovies?limit=${limit}`)
            console.log(response)
            if(!Array.isArray(response)){
                toast.error(response?.error )
                throw new Error("Invalid Response : it should be of type array")
            }
            return response
        }catch(error){
            console.error("Movies Fetch Error:: ", error)
        }
    },
    getMovieById: (id:string)=>{
        apiClient(`/getmovie/${id}`)
    },
    addMovie: (movies:Movie)=>{
        apiClient(`/addmovie`,{
            method: "PUSH",
            body: JSON.stringify(movies)
        })
    }
}

