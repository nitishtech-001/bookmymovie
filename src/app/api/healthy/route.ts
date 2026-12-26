import { connectDB } from "@/database/db";
import { NextRequest, NextResponse } from "next/server";
// just to check that user and movie model is crete or not 
import  {User} from "@/database/schema/user.schema"
import  {Movie} from "@/database/schema/movie.shema"

export async function GET(req:NextRequest){
    try{
        await connectDB()
        return NextResponse.json({
            success: true,
            message: "Server is healthy and DB is connected!!"
        })
    }catch(error){
        return NextResponse.json({
            success:"failure",

        }, {status:402})
    }
}
