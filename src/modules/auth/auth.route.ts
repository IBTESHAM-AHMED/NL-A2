import { Router } from "express";
import { authController } from "./auth.controller";

import { loginSchema, signUpSchema } from "./auth.validation";
import { validate } from "../../middleware/validate.middleware";

const authRouter = Router();

authRouter.post("/signup",validate(signUpSchema),authController.signUp);
authRouter.post("/login",validate(loginSchema),authController.login);

export default authRouter;




