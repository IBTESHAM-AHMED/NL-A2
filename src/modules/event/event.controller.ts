import { RequestHandler } from "express";


const createEvent: RequestHandler = async (req, res, next) => {
    try {

        res.status(201).json({
            success: true,
            message: "Event created successfully",
            // data: 
        })
    } catch (error) {
        next(error)
    }
}

export const eventController={
    createEvent,
}