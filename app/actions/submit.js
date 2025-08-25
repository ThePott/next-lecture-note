"use server"
import axios from "axios"
import { validationSchema } from "./validationSchema"

export const handleSubmit = async (initialState, formData) => {

  const rawFormData = {
    title: formData.get('title'),
    description: formData.get('description'),
  }

  const validatedFields = validationSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description'),
  })

  if (!validatedFields.success) {
    return validatedFields.error.issues
  }

  const response = await axios.post("http://localhost:8080/api/products", rawFormData)
  const data = response.data

  console.log({ data })
}
