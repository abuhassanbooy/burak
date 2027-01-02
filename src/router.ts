import express from "express";
const router = express.Router() ;
import memberController from "./controllers/member.controller";


router.post("/login",memberController.login);
// ^ browser post requestlarni amalga oshirolmaydi, u faqat get uchun xizmat qiladi. 

router.post("/signup",memberController.signup)
export default router ;