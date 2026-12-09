
import mongoose from "mongoose";
import config from "./config.js";

async function connectDB() {
    await mongoose.connect(config.MONGO_URI)

        .then(() => console.log('Connected to MongoDB'))
        .catch((error) => console.log('MongoDB not Connected', error))
}

export default connectDB