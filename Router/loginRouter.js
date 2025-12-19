import express,{Router} from "express"
import {login} from  "../Controller/userController.js"
import {auth} from "../middleware/authmiddleware.js"
const router=Router();
router.post("/",login)
router.get("/profile",auth)
export default router
