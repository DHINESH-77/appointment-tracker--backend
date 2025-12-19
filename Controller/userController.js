
import jwt from "jsonwebtoken"
export const login=async(req,res)=>{
    try{
      const{email,password}=req.body
      if(email!=="sample@gmail.com" || password!=="123"){
        return res.status(401).json({message:"Invalid credentials"})
      }
      const secret = process.env.JWT_Secret || "your-secret-key-12345";
      const token=jwt.sign({email},secret,{expiresIn:"1h"})
      res.cookie("token",token,{
        httpOnly:true, 
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        secure: process.env.NODE_ENV === "production"
      })
      res.json({message:"Logged in successfully", email})
    }
    catch(err){
        res.status(500).json({message:"Server error", error: err.message});
    }
}