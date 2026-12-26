// biz controllerlarni doim objectlar orqali hosil qilamiz . 
import  {Request,Response} from "express";
import {T} from "../libs/types/common"
import MemberService from "../models/member.service";

const restaurantController :T={} ; // {}bu yerga turli xil methodlarni berishimiz mumkin

restaurantController.goHome=(req:Request,res:Response)=>{
    try{
        res.send("Home Page")
    } catch(err){
        console.log("Error,goHome:",err)
    }
} ;

restaurantController.getLogin=(req:Request,res:Response)=>{
    try{
          res.send("Login Page")
    } catch(err){
        console.log("Error getLogin",err)
    }
} ;

restaurantController.getSignup=(req:Request,res:Response)=>{
    try{
          res.send("SignUp Page")
    } catch(err){
        console.log("Error getSignup",err)
    }
} ;

export default restaurantController ;
