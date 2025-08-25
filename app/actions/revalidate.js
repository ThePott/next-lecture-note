"use server"

import { revalidateTag, revalidatePath } from 'next/cache';

export const refeshAll = async () => {
    revalidatePath('/dashboard', 'page')
    // revalidateTag("user-status")
    // revalidateTag("product-status")
}

export const refreshUserStatus = async () => {
    revalidateTag("user-status")
}