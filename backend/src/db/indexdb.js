import mongoose from "mongoose"

import dotenv from "dotenv"
import logger from "../utils/logger.js"
dotenv.config()

const ConnectDb=async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        logger.info("database conneted succesfully")
    } catch (error) {
        logger.error("database error")
        process.exit(1)
        
    }
}
export default ConnectDb