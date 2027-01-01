import { Router } from "express";
import { validate } from "../../middleware/validate.middleware";
import { createEventSchema } from "./event.validation";
import { eventController } from "./event.controller";
import auth from "../../middleware/auth.middleware";


const eventRouter= Router();

eventRouter.post("/",auth("organizer"),validate(createEventSchema),eventController.createEvent);

export default eventRouter;