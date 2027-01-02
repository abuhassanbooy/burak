// biz controllerlarni doim objectlar orqali hosil qilamiz . 
import  {Request,Response} from "express";
import {T} from "../libs/types/common"
import MemberService from "../models/member.service";
import { Member, MemberInput, LoginInput } from "../libs/types/member";
import Errors from "../libs/Errors";



const memberService = new MemberService() ;
const memberController :T={} ; // {}bu yerga turli xil methodlarni berishimiz mumkin

memberController.signup = async (req: Request, res: Response) => {
    try{
         console.log("member controllerda signUp  ishga tushdi")
        const input : MemberInput = req.body,
        result:Member= await memberService.signup(input);
         res.json({member:result})
        
    // TODO : TOKENS 
          
    } catch(err){
        console.log("Error member controller SignUP",err) ;
        if (err instanceof Errors) res.status(err.code).json(err);
        else res.status(Errors.standard.code).json(Errors.standard);
       //  res.json({member:err})
    }
} ;


memberController.login=async (req:Request,res:Response)=>{
    try{
         console.log("Member controllerda Login  ishga tushdi")
        
        const input: LoginInput = req.body ,
        result = await memberService.login(input)

    // TODO : TOKENS 

            res.json({member:result})
    } catch(err){
        console.log("Error member controller login",err)
            // res.json({member:err})
    }
} ;


export default memberController ;
