import { publicProcedure, router } from "../../trpc";

import {
    createUserWithEmailAndPasswordInputModel,
    createUserWithEmailAndPasswordOutputModel
} from "./model"
import { userService } from "../../services";
import { createUserWithEmailAndPassword } from "@repo/services/user/model";
import { generatePath } from "../../utils/path-generator";
const getPath = generatePath("/authentication")
const TAGS = ["Authentication"]

/*
/authentication/createUserWithEmailAndPassword
*/

export const authRouter = router({
    createUserWithEmailAndPassword: publicProcedure.meta({
        openapi: {
            method: "POST",
            path: getPath("/createUserWithEmailAndPassword"),
            tags:TAGS,
        }
    })
        .input(createUserWithEmailAndPasswordInputModel)
        .output(createUserWithEmailAndPasswordOutputModel)
        .mutation(async ({ input, ctx }) => {
            const { fullName, email, password } = input
            const { id, token } = await userService.createUserWithEmailAndPassword({
                fullName,
                email,
                password
            })
            ctx.setCookie("token", token, {
                httpOnly: true,
                secure: false,
                sameSite: "strict",
                maxAge: 15 * 24 * 60 * 60 * 1000,
            })
            return {
                id,
            }
            }
        ),
})