// biz controllerlarni doim objectlar orqali hosil qilamiz . 
import  {Request,Response} from "express";
import {T} from "../libs/types/common"

const memberController :T={} ; // {}bu yerga turli xil methodlarni berishimiz mumkin

// react loyiha uchun : 
// memberController.goHome=(req:Request,res:Response)=>{
//     try{
//         res.send("Home Page")
//     } catch(err){
//         console.log("Error,goHome:",err)
//     }
// } ;

// memberController.getLogin=(req:Request,res:Response)=>{
//     try{
//           res.send("Login Page")
//     } catch(err){
//         console.log("Error getLogin",err)
//     }
// } ;

// memberController.getSignup=(req:Request,res:Response)=>{
//     try{
//           res.send("SignUp Page")
//     } catch(err){
//         console.log("Error getSignup",err)
//     }
// } ;

export default memberController ;
