"use client"

import { ModeToggle } from "./ThemeToggle"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { Select, SelectTrigger, SelectGroup, SelectContent, SelectValue, SelectItem } from "./ui/select"
import Link from "next/link"


const locations = ["Dhanbad", "Ranchi", "Patna", "Mumbai", "Banlore", "Delhi", "Sabarmati"]

export default function Navbar() {
  const handleSumit = () => {
    console.log("User search for something")
  }

  return (
    <>
      <Link href="/" className="flex justify-center items-center sm:hidden text-center w-full mt-5 font-semibold">
        <h4 className="text-lg ">BookMy<span className="text-blue-400">Movie</span></h4>
      </Link>
      <div className="flex justify-between items-center dark:bg-white/20 mx-auto px-5 sm:px-10 gap-5 rounded-md h-10 sm:h-15 bg-black/20 my-5 sm:my-10">

        <Link href="/" className="hidden sm:flex font-semibold">
          <h4 className="text-lg md:text-xl lg:text-2xl ">BookMy<span className="text-blue-400">Movie</span></h4>
        </Link>

        <div className="flex-1 max-w-1/2">
          <div className="flex">
            <Input type="text" className="p-0.5 pl-2 rounded-r-none h-8 sm:h-9 focus-visible:ring-0 focus-visible:border-input " placeholder="Search here..." />
            <button onClick={handleSumit} className="ml-[-3] rounded-r-sm border-2 border-l-0 flex items-center justify-center hover:cursor-pointer w-12">
              < Search />
            </button>
          </div>

        </div>
        <div className="flex gap-5 items-center ">
          <Select name="location" id="gps" modal={false} >
            <SelectTrigger className="w-20 sm:w-32" >
              <SelectValue placeholder="Select City" />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false} >
              <SelectGroup >
                {locations.map((value, key) => (
                  <SelectItem key={key} value={value} className="sm:cursor-pointer">{value}</SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <div className="inline-block m-1 hover:cursor-pointer">
            <ModeToggle />
          </div>
        </div>
      </div>
    </>
  )
}
