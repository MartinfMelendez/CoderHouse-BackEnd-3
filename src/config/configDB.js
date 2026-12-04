import mongoose from "mongoose";
import env from './variablesEnv.js'
const connectDB = async () => {
    try {
        await mongoose.connect(env.MONGO_URI)
        console.log("MongoDB conectado correctamente")
    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}

export default connectDB