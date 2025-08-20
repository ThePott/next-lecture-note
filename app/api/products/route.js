import { NextResponse } from "next/server"
import axios from "axios"

export async function GET(request) {
    try {
        const response = await axios.get("http://localhost:8080/api/products")
        return NextResponse.json(response.data, { status: 200 })
        // throw new Error("---- new error")
    } catch (error) {
        const failedResponse = NextResponse.json({ 
            didFail: true, 
            error: "ROUTE_HANDLER_ERROR" 
        }, { status: 200 })
        return failedResponse
    }
}