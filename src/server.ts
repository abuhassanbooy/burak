import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";

mongoose.connect(process.env.MONGO_URL as string, {})
 
.then((data) => {
    console.log("Mongo db connetion succeed") //`MongoDb is running successfully on port:${PORT}`
    const PORT = process.env.PORT ?? 3003 ;
})
.catch((err)=>{
    console.log("Error on connection MOngoDb",err)
});