// biz controllerlarni doim objectlar orqali hosil qilamiz . 
import  {Request,Response} from "express";
import {T} from "../libs/types/common"
import MemberService from "../models/member.service";

const restaurantController :T={} ; // {}bu yerga turli xil methodlarni berishimiz mumkin

restaurantController.goHome=(req:Request,res:Response)=>{
    try{
        console.log("GO Home ishga tushdi")
        res.send("Home Page")
        //types of response : send | json | redirect | end | render

    } catch(err){
        console.log("Error,goHome:",err)
    }
} ;

restaurantController.getLogin=(req:Request,res:Response)=>{
    try{
        console.log("Get Login ishga tushdi")
          res.send("Login Page")
    } catch(err){
        console.log("Error getLogin",err)
    }
} ;

restaurantController.getSignup=(req:Request,res:Response)=>{
    try{
         console.log("Get SignUP  ishga tushdi")
          res.send("SignUp Page")
    } catch(err){
        console.log("Error getSignup",err)
    }
} ;

restaurantController.processLogin=(req:Request,res:Response)=>{
    try{
         console.log("processLogin  ishga tushdi")
         res.send("processLogin page")
          
    } catch(err){
        console.log("Error processLogin",err)
    }
} ;

restaurantController.processSignUP=(req:Request,res:Response)=>{
    try{
         console.log("processSignUP  ishga tushdi")
         res.send("processSignUP page")
          
    } catch(err){
        console.log("Error processSignUP",err)
    }
} ;

export default restaurantController ;
