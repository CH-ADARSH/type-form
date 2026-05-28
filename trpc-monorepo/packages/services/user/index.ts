import { db, eq } from "@repo/database"
import {userTable} from "@repo/database/models/user"
import { createUserWithEmailAndPassword,generateUserTokenPaylaod,type GenerateUserTokenPaylaodType, type CreateUserWithEmailAndPasswordType } from "./model"
import bcrypt from "bcryptjs"
import * as JWT from "jsonwebtoken"
import { env } from "./../env"

export default class UserService{
    private async getUserByEmail(email:string) {
        
        const result = await db.select().from(userTable).where(eq(userTable.email, email))
        
        if (!result || result.length === 0) return null
        return result[0]
    }

    private async generateUserToken(payload: GenerateUserTokenPaylaodType) {
        const { id } = await generateUserTokenPaylaod.parseAsync(payload)
        
        const token = JWT.sign({ id }, env.JWT_SECRET)
        
        return { token };
    }

    public async createUserWithEmailAndPassword(payload: CreateUserWithEmailAndPasswordType) {

        const { fullName, email, password } = await createUserWithEmailAndPassword.parseAsync(payload)
        
        const existingUser = await this.getUserByEmail(email)
        if (existingUser) throw new Error("User with this email already exists")
        
        const passwordHash = await bcrypt.hash(password, 10)
        
        const result = await db.insert(userTable).values({ fullName, email, passwordHash }).returning({ id: userTable.id })
        
        if (!result || result.length === 0 || !result[0]?.id) {
            throw new Error("Something went wrong while creating a new user")
            
        }

        const { token } = await this.generateUserToken({ id: result[0].id })
        return {
            id: result[0].id,
            token,
        }
    }
}