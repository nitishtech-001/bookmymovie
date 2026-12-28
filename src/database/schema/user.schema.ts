import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: true,
        require: true
    },
    email: {
        type: String,
        unique: true,
        require: true
    },
    password: {
        type: String,
        require: true
    },
    avatar: {
        type: String,
        default: "https://ik.imagekit.io/nitishtech001/bookmymovie/movie_lover_profile_pic.png"
    },
    dateofbirth: {
        type: Date,
        require: true
    }


},{timestamps: true})

export const User = mongoose.model("User", userSchema)