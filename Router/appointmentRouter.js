import express,{Router} from "express";
import {postapp,fetchapp, deletebyid} from "../Controller/appointmentController.js"


const router=Router();
router.post("/",postapp)
router.get("/",fetchapp)
router.delete("/:id",deletebyid)

export default router