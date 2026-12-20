import { pool } from "./db";


const createTable = `
CREATE TABLE IF NOT EXISTS users(
id SERIAL PRIMARY KEY,
name VARCHAR(255) NOT NULL,
email VARCHAR(255) UNIQUE NOT NULL,
password VARCHAR(255) NOT NULL,
role VARCHAR(25) NOT NULL
   CHECK (role IN('attendee','organizer'))DEFAULT 'attendee',
created_at TIMESTAMP DEFAULT NOW(),
updated_at TIMESTAMP DEFAULT NOW()
)`

export const initDB= async()=>{
    await pool.query(createTable);
    console.log("DB Tables Created Successfully!!");
} 