import { toast } from "react-toastify"

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ? `${process.env.NEXT_PUBLIC_SITE_URL}/api` : "/api"

export async function apiClient<T>(endpoint: string, options: RequestInit={}):Promise<T>{
    console.log("Endpoint ::: ", `${BASE_URL}${endpoint}`)
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    })

    if(!response.ok){
        toast.error("Something went wrong check logs!")
        throw new Error(`API Error: ${response.status}`)
    }

    return response.json()
}