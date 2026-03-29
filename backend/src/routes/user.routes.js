import express from "express"
const userRouter = express.Router();
import {registerController,loginController,logOutController} from "../controller/user.controller.js"
import { identifyUser } from "../middleware/identifyUser.middleware.js";
 
userRouter.post("/register",registerController)
userRouter.post("/login",loginController)
userRouter.post("/logout",identifyUser,logOutController)

 



export default userRouter