import dotenv from "dotenv";
dotenv.config();      // environmental ozgaruvchi . 

import mongoose from "mongoose"; // bu qalam 
import app from "./app"

mongoose.connect(process.env.MONGO_URL as string, {})
 
.then((data) => {
    console.log("Mongo db connetion succeed") 
    const PORT = process.env.PORT ?? 3003 ;
    app.listen(PORT,function(){
        console.info(`The server is running successfully on port:${PORT}`);
        console.info(`Admin project on http://localhost:${PORT}/admin \n`)

    })     //1-qadam . Server ishga tushyapti. 
})
.catch((err)=>{
    console.log("Error on connection MOngoDb",err)
}); 