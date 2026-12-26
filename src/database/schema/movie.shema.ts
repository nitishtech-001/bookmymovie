
import mongoose from "mongoose"

const movieSchema = new mongoose.Schema({
    title: {
        type: String ,
        require: true,
    },
    posterUrl: {
        type: String,
        default: "http://www.impawards.com/2026/posters/dune_part_three_ver24.jpg",
        require
    },
    rating: {
        type:String,
        require
    },
    genres : {
        type: Array,
        require
    },
    languages: {
        type: Array,
        require
    },
    certificate: {
        type: String,
        require
    },
    isPromoted: {
        type: Boolean,
        default: false
    },
    description: {
        type: String
    }
    
}, {timestamps:true})


export const Movie = mongoose.model("Movie", movieSchema)

