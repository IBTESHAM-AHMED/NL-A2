import { pool } from "../../config/db";
import { IUser } from "../../modules/auth/auth.interface";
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
    return result;
}

export const authService = {
    signUp,
} 