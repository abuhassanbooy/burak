import mongoose,{Schema} from "mongoose";
import memberController from "../controllers/member.controller";
import { MemberStatus, MemberType } from "../libs/enums/member.enum";

// schemani hosil qilish: schema first & code first
// member Schema bu object . 
const memberSchema = new Schema({
    memberType:{
        type:String,
        enum: MemberType,
        default:MemberType.USER 
    },

    memberStatus:{
        type: String ,
        enum: MemberStatus ,//enum qiymatlar aniq belgilangan qiymatlarni oladi
        default : MemberStatus.ACTIVE ,
    },

    memberNick:{
        type:String ,
        index :{unique:true , sparse:true} , 
        required : true
    },

    memberPhone :{
        type:String,
        index :{unique:true , sparse:true} ,
        required: true ,

    },

    memberPassword :{
        type:String,
        select :false ,
        required: true , 
    } ,

    memberAddress : {
        type:String ,
    },

     memberDesc : {
        type:String ,
    },

     memberImage : {
        type:String ,
    },


     memberPoints : {
        type:Number ,
        default:0,
    },

} ,
{timestamps:true}        // updated ad & created ad ... 

);

export default mongoose.model("Member",memberSchema)