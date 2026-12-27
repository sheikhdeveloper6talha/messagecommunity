import {z} from 'zod'

export const SignInValidation = z.object({
    identifier : z.string(),
    password    : z.string()
})