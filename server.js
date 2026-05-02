import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import cookieParser from "cookie-parser"
import appointmentRouter from "./Router/appointmentRouter.js"
import diaryRouter from "./Router/diaryRouter.js"
import loginRouter from "./Router/loginRouter.js"
import dotenv from "dotenv"
dotenv.config()
mongoose.connect(process.env.MONGO_URI || "mongodb+srv://dhinesh:<password>@cluster0.k4fs6a9.mongodb.net/mydb?appName=Cluster0")
.then(()=>console.log("connected succesfully")).catch(err=>console.log("error happened",err));
let app=express()
const logger=(req,res,next)=>{
    console.log(req.method,new Date().toLocaleTimeString());
    next()
}
app.use(logger)
app.use(express.json())
app.use(cookieParser())

const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean)

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true)
        } else {
            callback(new Error("Not allowed by CORS"))
        }
    },
    credentials: true
}))

app.use("/login",loginRouter)
app.use("/app",appointmentRouter)
app.use("/diary", diaryRouter)

app.get("/",(req,res)=>{
    res.json({message:"API is running"})
})

app.listen(5000,()=>{
    console.log("server running on 5000");
}
)
