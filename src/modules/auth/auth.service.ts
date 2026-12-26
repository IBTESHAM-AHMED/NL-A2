
import { pool } from "../../config/db";
import { IUser } from "../../modules/auth/auth.interface";
import { AppError } from "../../types/appError";
import { jwtHelpers } from "../../utils/jwtHelpers";
import { passHelpers } from "../../utils/passwordHelpers";

//* Register User
const signUp = async (payload: IUser) => {
    const { name, email, password, role } = payload;
    const hashedPassword = await passHelpers.hashpassword(password);
    const result = await pool.query(`
        INSERT INTO users (name,email,password,role)
        VALUES ($1,$2,$3,COALESCE($4,'attendee')) 
        RETURNING id,name,email,role,created_at,updated_at
        `, [name, email, hashedPassword, role]
    )
    return result.rows[0];
}

//* Login User
const login = async (email: string, password: string) => {
    const ifUserExists = await pool.query(`
        SELECT * FROM users WHERE email=$1
        `, [email]);

    const user = ifUserExists.rows[0];
    // console.log(user); returns undefined if no user


    if (!user) throw new AppError("Invalid Email or Password!",401);

    const checkPass = await passHelpers.compareHash(password, user.password);

    if (!checkPass) throw new AppError("Invalid Email or Password!",401);

    delete user.password;
    delete user.created_at;
    delete user.updated_at;
    //* Genarate JWT Token
    const token = jwtHelpers.generateToken({
        id: user.id,
        role: user.role
    });
    return { token, user };
}
export const authService = {
    signUp,
    login
} 