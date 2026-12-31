import { connectDB } from "@/database/db";
import { Movie } from "@/database/schema/movie.shema";
import { NextRequest, NextResponse } from "next/server";


export async function GET(req:NextRequest) {
    try {
        const searchParams = req.nextUrl.searchParams
        const limit = searchParams.get("limit")
        await connectDB()
        // fetching the movie from the db
        const movies = await Movie.find().limit(parseInt(limit!))
        if (movies) {
            return NextResponse.json(movies)
        } else {
            return NextResponse.json({
                error: "No movie found in Db",
            }, {status: 402})
        }
    } catch (error) {
        console.error("Fetching move Error ::: ", error)
        return NextResponse.json({
            error: "Internal Server Error : can't find movies"
        }, { status: 500 })
    }
}