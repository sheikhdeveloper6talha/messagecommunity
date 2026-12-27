import {z} from 'zod'

export const verifyCode = z.object({
    codeValidate : z.string().length(6 , {message : "Verification must be 6 digit"}) 
})