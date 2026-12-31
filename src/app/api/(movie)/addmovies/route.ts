import { Movie } from "@/database/schema/movie.shema";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/database/db"; 


export async function POST(req: NextRequest, res: NextResponse) {
  // getting the body
  let body
  try{
    body = await req.json()
  }catch(error:any){
    return Response.json({
      error: "Invalid of emty Json Body"
    }, {status: 400})
  }

  // validting the body
  if(!body || !Array.isArray(body) || body.length === 0){
    return Response.json({
      error: "Request body must be a non-empty array of movie objects"
    },{status: 400} )
  }

  // inderting movie to the database
  try {
    await connectDB()
    const savedMovies = await Movie.insertMany(body)
    // we have loop through the body which is of type array of object
    return NextResponse.json({
      message: "Movie Inserted Successfully To Database",
      count: savedMovies.length,
      data: savedMovies
    }, {status: 201})
  } catch (error) {
    console.error("Movie Push Error ::: ", error)
    return NextResponse.json({
      error: "Internal Server Error : Failed to save movies"
    }, {status: 500})
  }
}