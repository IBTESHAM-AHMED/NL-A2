import app from "./app";

const PORT = process.env.PORT;
const server = () => {
    try {
        app.listen(PORT, () => {
            console.log(`Server listening on port ${PORT}`)
        })
    } catch(error) {
        console.error("Failed to connect port",error);
    }
}