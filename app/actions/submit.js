"use server"
import { z } from "zod"
import { validationSchema } from "./validationSchema"

export const handleSubmit = async (formData) => {
  const rawFormData = {
    title: formData.get('title'),
    description: formData.get('description'),
  }

  console.log({ rawFormData })

  const validatedFields = validationSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description'),
  })

  if (!validatedFields.success) {
    const tree = z.treeifyError(validatedFields.error)
    console.log({ tree }, validatedFields.error)

    return { errors: tree }
  }
}
