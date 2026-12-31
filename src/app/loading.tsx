"use client"

import { usePathname } from "next/navigation"
import HomeScreenSkeletion from "@/components/skeleton/homescreen"
export default function Loading(){
    const pathname = usePathname()
    if(pathname == "/"){
        return <HomeScreenSkeletion />
    }else{
        return (
            <div>Not implemented yet</div>
        )
    }
}