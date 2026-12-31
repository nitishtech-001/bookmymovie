
import mongoose from "mongoose"

const movieSchema = new mongoose.Schema({
    title: {
        type: String ,
        require: true,
    },
    posterUrl: {
        type: String,
        default: "http://www.impawards.com/2026/posters/dune_part_three_ver24.jpg",
        require: true
    },
    rating: {
        type:String,
        require: true
    },
    votes: {
        type: String,
        default: "1"
    },
    genres : {
        type: Array,
        require: true
    },
    languages: {
        type: Array,
        require: true
    },
    certificate: {
        type: String,
        require: true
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

