import { z } from "zod"

export const createUserWithEmailAndPassword = z.object({
    fullName: z.string().describe("full name of the user"),
    email: z.email().describe("Email of the user"),
    password:z.string().describe("Password of the user"),
})

export type CreateUserWithEmailAndPasswordType = z.infer<typeof createUserWithEmailAndPassword>

export const generateUserTokenPaylaod = z.object({
    id:z.string().describe("Id of the User")
})
export type GenerateUserTokenPaylaodType = z.infer<typeof generateUserTokenPaylaod>