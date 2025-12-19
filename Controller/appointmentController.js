import Appointment from "../module/appointment.js"
// import mongoose from "mongoose"


export const postapp=async(req,res)=>{
    try{
    let n_app=new Appointment(req.body);
    await n_app.save()
    res.json(n_app)
    }
    catch(err){
        res.send(err)
    }
}
export const fetchapp=async(req,res)=>{
    try{
      let app=await Appointment.find()
      res.json(app)
    }
    catch(err){
        res.send(err)
    }
}
export const fetchbyid=async(req,res)=>{
    try{
    let fid=await Appointment.findById(req.params.id)
    res.send(fid)
    }
    catch(err){
        res.send(err)
    }
}
export const deletebyid=async(req,res)=>{
    try{
     await Appointment.findByIdAndDelete(req.params.id)
     res.send("deleted successfully")
    }
    catch(err){
        res.send(err)
    }
}
