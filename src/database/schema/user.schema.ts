import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: true,
        require
    },
    email: {
        type: String,
        unique: true,
        require
    },
    password: {
        type: String,
        require
    },
    avatar: {
        type: String,
        default: "https://ik.imagekit.io/nitishtech001/bookmymovie/movie_lover_profile_pic.png"
    },
    dataofbirth: {
        type: Date,
        require
    }


},{timestamps: true})

export const User = mongoose.model("User", userSchema)