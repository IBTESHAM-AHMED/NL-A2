import { RequestHandler } from "express";
import { authService } from "./auth.service";



const signUp: RequestHandler = async (req, res, next) => {

    try {
        const user= await authService.signUp(req.body);
        
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: user,
        })
    } catch (error:any) {
        res.status(500).json({
            success: false,
            message : error?.message,
            data: error
        })
    }
}
const login: RequestHandler = async (req, res, next) => {
    try {
        const {email,password}=req.body;
        const {user, token}= await authService.login(email,password);
        res.status(200).json({
            success: true,
            message: "Login successful",
            data: {user,token},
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
    signUp,
    login
}