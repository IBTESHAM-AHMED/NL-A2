import { RequestHandler } from "express";
import { authService } from "./auth.service";



const signUp: RequestHandler = async (req, res, next) => {

    try {
        const result= await authService.signUp(req.body);
        
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: result.rows[0],
        })
    } catch (error:any) {
        res.status(500).json({
            success: false,
            message : error?.message,
            data: error
        })
    }
}

export const authController = {
    signUp
}