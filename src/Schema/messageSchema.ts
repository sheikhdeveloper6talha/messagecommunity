import {z} from 'zod'

export const ContentValidation = z.object({
    content : z.string()
})