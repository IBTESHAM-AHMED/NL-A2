import { RequestHandler } from "express";
import bcrypt from "bcrypt"
import { passHelpers } from "../../utils/passwordHelpers";
import { pool } from "../../config/db";


const signUp: RequestHandler = async (req, res, next) => {

    try {
        const { name, email, password, role } = req.body;

        const hashedPassword = await passHelpers.hashpassword(password);
        const result = await pool.query(`
        INSERT INTO users (name,email,password,role)
        VALUES ($1,$2,$3,$4) 
        RETURNING id,name,email,role,updated_at,created_at
        `, [name, email, hashedPassword, role]
        )

        res.send({
            message: "user signUped Successfully!",
            data: result
        })
    } catch (error) {
        res.send({
            message: error instanceof Error ? error.message : "An Unkown Error occured",
            data: error
        })
    }
}

export const authController = {
    signUp
}