import {z} from 'zod'

export const AcceptMessageValidation = z.object({
    acceptMessags : z.boolean()
})