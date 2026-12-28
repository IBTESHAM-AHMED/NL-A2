import { RequestHandler } from "express";
import { ZodType } from "zod";
import { AppError } from "../types/appError";

export const validate =
    (schema: ZodType, source: "body" | "query" | "params" = "body"): RequestHandler =>
    (req, res, next) => {
        const result = schema.safeParse(req[source]);

        if (!result.success) {
            const errors = result.error.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message,
            }));
            return next(new AppError("Validation Error", 400, errors));
        }

        next();
    };