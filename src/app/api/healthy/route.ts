import { connectDB } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";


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
