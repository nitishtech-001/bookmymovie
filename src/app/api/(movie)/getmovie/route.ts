import { connectDB } from "@/database/db";
import { Movie } from "@/database/schema/movie.shema";
import { NextRequest, NextResponse } from "next/server";


export async function GET(req:NextRequest) {
    try {
        console.log(req)
        const searchParams = req.nextUrl.searchParams
        const limit = searchParams.get("limit")
        await connectDB()
        // fetching the movie from the db
        const movies = await Movie.find().limit(parseInt(limit!))
        if (movies) {
            return NextResponse.json({
                message: `Total of ${movies.length} found in db`,
                movies: movies
            })
        } else {
            return NextResponse.json({
                message: "No movie found in Db",
            })
        }
    } catch (error) {
        console.error("Fetching move Error ::: ", error)
        return NextResponse.json({
            message: "something wrong with server"
        }, { status: 500 })
    }
}