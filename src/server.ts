import config from "./config/env";
import app from "./app";

// const PORT = process.env.PORT ;
const server = async() => {
    try {
        app.listen(config.port, () => {
            console.log(`Server listening on port ${config.port}`)
        })
    } catch (error) {
        console.error("Failed to connect port", error);
    }
}
server();