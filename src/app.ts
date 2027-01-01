import express, { Application, Request } from "express"
import cors from "cors";
import  errorHandler  from "./middleware/error.middleware";
import authRouter from "./modules/auth/auth.route";
import eventRouter from "./modules/event/event.route";

const app = express();


app.use(cors({origin:"*"}));
app.use(express.json());
app.use(express.urlencoded({extended: true}))

app.get("/",(req,res)=>{
    res.send({message: "Welcome to Event Hive!!!"})
})

app.use("/api/v1/auth",authRouter);
app.use("/api/v1/events",eventRouter);


app.use(errorHandler)

export default app;

