import express from "express";
const routerAdmin = express.Router() ;
import restaurantController from "./controllers/restaurant.controller";


/** Restaurant */
routerAdmin.get("/",restaurantController.goHome
);

routerAdmin
 .get("/login",restaurantController.getLogin)

.post("/login",restaurantController.processLogin);
// ^ browser post requestlarni amalga oshirolmaydi, u faqat get uchun xizmat qiladi. 

routerAdmin
.get("/signup",restaurantController.getSignup)
.post("/signup",restaurantController.processSignUP)

/** Product */

/** User */

export default routerAdmin ;