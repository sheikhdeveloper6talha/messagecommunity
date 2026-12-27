import {z} from 'zod'
export const userNamevalidation = z.
string()
.min(2 , "Users Name Must be at least 3 characters")
.max(20 , "Users Name Must be more than 20 characters")
.regex(/^[a-zA-Z0-9]+$/, 'User name must not contain special characters')

export const SignUpSchemaValidation = z.object({
    username : userNamevalidation,
    email : z.string().email({message : "Invalid email Address"}),
    password : z.string().min(6 , {message : "Password must be at least 6 characters"})
})