import config from "./config/env";
import app from "./app";
import { initDB } from "./config/initdb";

// const PORT = process.env.PORT ;
const server = async() => {
    try {
        await initDB();
        console.log("Tables created Succesfully");
        app.listen(config.port, () => {
            console.log(`Server listening on port ${config.port}`)
        })
    } catch (error) {
        console.error("Failed to connect port", error);
    }
}
server();