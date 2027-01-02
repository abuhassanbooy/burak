// biz controllerlarni doim objectlar orqali hosil qilamiz . 
import  {Request,Response} from "express";
import {T} from "../libs/types/common"
import MemberService from "../models/member.service";
import { LoginInput, MemberInput } from "../libs/types/member";
import { MemberType } from "../libs/enums/member.enum";



const memberService = new MemberService();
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

restaurantController.getSignup=(req:Request,res:Response)=>{
    try{
         console.log("Get SignUP  ishga tushdi")
          res.send("SignUp Page")
    } catch(err){
        console.log("Error getSignup",err)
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




restaurantController.processSignUP = async (req: Request, res: Response) => {
    try{
         console.log("processSignUP  ishga tushdi")
         const newMember : MemberInput = req.body;
         newMember.memberType= MemberType.RESTAURANT   ;
         const result = await memberService.processSignUP(newMember);
         res.send(result)

             // TODO : SESSIONS AUTHENTICATION QILLAMIZ. 
          
    } catch(err){
        console.log("Error processSignUP",err)
        res.send(err)
    }
} ;

restaurantController.processLogin=async (req:Request,res:Response)=>{
    try{
         console.log("processLogin  ishga tushdi")
         console.log("Body:",req.body)
         const input: LoginInput = req.body ;
        const result = await memberService.processLogin(input)

         res.send(result)

          // TODO : TOKENS AUTHENTICATION 
          
    } catch(err){
        console.log("Error processLogin",err)
        res.send(err)
    }
} ;


export default restaurantController ;
