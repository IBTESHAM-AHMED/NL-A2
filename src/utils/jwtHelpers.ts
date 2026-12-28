import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config/env";



const generateToken = (payload: JwtPayload) => {
    return jwt.sign(payload, config.jwt_secret, {
        expiresIn: config.jwt_expires_in,
    })
}

const verifyToken = (token: string) => {
    return jwt.verify(token, config.jwt_secret as string) as jwt.JwtPayload;
}

export const jwtHelpers = {
    generateToken,
    verifyToken,
}