
import { pool } from "../../config/db";
import { IUser } from "../../modules/auth/auth.interface";
import { jwtHelpers } from "../../utils/jwtHelpers";
import { passHelpers } from "../../utils/passwordHelpers";

const signUp = async (payload: IUser) => {

    const { name, email, password, role } = payload;
    const hashedPassword = await passHelpers.hashpassword(password);
    const result = await pool.query(`
        INSERT INTO users (name,email,password,role)
        VALUES ($1,$2,$3,$4) 
        RETURNING id,name,email,role,created_at,updated_at
        `, [name, email, hashedPassword, role]
    )
    return result.rows[0];
}
const login = async (email:string,password:string) =>{
    const ifUserExists =await pool.query(`
        SELECT * FROM users WHERE email=$1
        `,[email]);
        const user = ifUserExists.rows[0];

        if(!user|| !passHelpers.compareHash(password,user.password)){
            const error = new Error("Invalid Email or Password!!")
            throw error;
        }
        const token = jwtHelpers.generateToken({
            id:user.id, 
            email:user.email, 
            role:user.role 
        });
        return {user,token};
}
export const authService = {
    signUp,
    login
} 