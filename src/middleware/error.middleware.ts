import { ErrorRequestHandler } from "express";
import { AppError } from "../types/appError";



const errorHandler: ErrorRequestHandler = (err, req, res, next) => {

    if (err instanceof AppError) {
        res.status(err.statusCode).json({
            success: false,
            message: err.message,
            ...(err.errors && { errors: err.errors }),
        })

        return;
    }
    if (err?.code === "23505") {
        res.status(409).json({ success: false, message: "Email already registered" });
        return;
    }
    console.error(err);

    res.status(500).json({ success: false, message: "Internal Server Error" });
};

export default errorHandler;