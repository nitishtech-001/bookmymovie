"use client"

import { ModeToggle } from "./ThemeToggle"

const locations = ["Dhanbad", "Ranchi", "Patna", "Mumbai", "Banlore", "Delhi", "Sabarmati"]

export default function Navbar() {
  const handleSumit = () => {
    console.log("User search for something")
  }

  return (
    <div className="flex justify-between items-center max-w-5xl dark:bg-white/20 mx-auto px-10 rounded-md mt-2 h-10 bg-black/60">
      <div>
        <h4 className="text-md sm:text-lg md:text-2xl ">BookMy<span className="text-yellow-400">ShowLite</span></h4>
      </div>
      <div className="flex min-w-1/2 items-center justify-between">
        <div className="border-2 rounded-md">
          <input type="text" className="outline-0 p-0.5 pl-2" placeholder="Search here..." />
          <button onClick={handleSumit} className="rounded-full bg-blue-400 mx-1 text-sm text-center hover:cursor-pointer w-6">OK</button>
        </div>
        <div className="flex gap-5 items-center ">
          <select name="location" id="gps" className="rounded-md bg-white text-black">
            {locations.map((value, key) => (
              <option value={value} key={key}>{value}</option>
            ))}
          </select>
          <div className="inline-block m-1">
            <ModeToggle />
          </div>
        </div>
       
      </div>
    </div>
  )
}
