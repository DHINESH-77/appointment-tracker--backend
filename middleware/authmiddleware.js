import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()
export const auth=(req,res,next)=>{
    try{
   const token =req.cookies.token;
   if(!token){
    return res.status(401).json({message:"Not authenticated"})
   }
   const secret = process.env.JWT_Secret || "mysecretkey";
   const decoded = jwt.verify(token,secret)
   req.user = decoded;
   next()
}
catch(err){
    return res.status(401).json({message:"Invalid token", error: err.message})
}
}