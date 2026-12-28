
import { AppError } from "../types/appError";
import { Role } from "../types/roletype";
import type { NextFunction, Request, Response } from "express";
import { jwtHelpers } from "../utils/jwtHelpers";

const auth= (...roles: Role[])=>{
    return (req:Request, res: Response, next: NextFunction)=>{
        // todo: Check if the token is present in the request header

        const header = req.headers.authorization
        if (!header){
            return next(new AppError("Unauthorised: Token Missing", 401))
        }

        const token = header.replace(/^Bearer\s+/i,"").trim()
         // todo: Verify Token
         let decoded;
         try {
            decoded= jwtHelpers.verifyToken(token);
         } catch {
            throw new AppError("Unauthorised: Invalid or Expired Token",401)
         }
         // todo:Check if correctly signed token with a different payload counts as malformed.
         
         // todo: check user role
    }
}