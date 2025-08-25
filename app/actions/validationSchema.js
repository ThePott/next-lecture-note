import { z } from 'zod'
 
export const validationSchema = z.object({
  title: z.string().min(3, "이름은 3자 이상이어야 해요"),
  description: z.string().min(10, "설명은 10자 이상이어야 해요"),
})