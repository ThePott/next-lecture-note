import axios from "axios"

export const axiosJsonplaceholder = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com/posts"
})

/** do nothing */
const handleSuccess = (response) => {
    if (response.data.length === undefined) {
        console.log("---- SUCCESS data:", Object.keys(response.data).length)
    } else {
        console.log("---- SUCCESS data:", response.data.length)
    }
    return response
}


const handleFailure = (error) => {
    console.error("---- ERROR OCCURRED:", error.response?.status ? error.response.status : error)
    console.log({error})

    return Promise.reject(error)
}

// Add a response interceptor
axiosJsonplaceholder.interceptors.response.use(handleSuccess, handleFailure)

export default axiosJsonplaceholder