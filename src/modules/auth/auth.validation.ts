import { z } from "zod";
import { User_Role } from "../../types/roletype";

export const signUpSchema = z.object({
  name: z.string().min(2),
  email: z.email(),
  password: z.string().min(4),
  role: z.enum(User_Role).optional(),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(4),
});