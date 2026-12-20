import { Router } from "express";
import { authController } from "./auth.controller";

const authRouter = Router();

authRouter.post("/signUp",authController.signUp);

export default authRouter;
