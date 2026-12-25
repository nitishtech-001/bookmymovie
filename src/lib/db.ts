import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI

if(!MONGODB_URI){
    throw new Error("Mongodb connection string missing")
}

export const connectDB = async ()=>{
    if(mongoose.connection.readyState >= 1){
        return
    }

    try{
        const conn = await mongoose.connect(MONGODB_URI)
        console.log("Database Connected Success :: ", conn.connection.host)
    }catch(error){
        console.error("Database connection fail :::: ",error)
    }
}