import app from './app.js';
import dot from "dotenv";
dot.config()
import { connectMongo } from "./infrastructure/database/mongo.js";
await connectMongo();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
