import { axiosJsonplaceholder } from "./axiosSettings"

export const getOneProduct = async (id) => {
    if (typeof id !== "number" || id !== Math.floor(id) || id < 0) { return <p>Invalid URL</p> }

    const response = await axiosJsonplaceholder.get(`/${id}`)
    const result = response.data
    console.log({ result })
    return result
}