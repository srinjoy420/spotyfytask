import app from "./app.js"
import dotenv from "dotenv"
import logger from "./utils/logger.js"
import ConnectDb from "./db/indexdb.js"
dotenv.config()
const port=process.env.PORT || 3001

ConnectDb()



app.listen(port,()=>{
    logger.info("app is running on port",port)
    
})