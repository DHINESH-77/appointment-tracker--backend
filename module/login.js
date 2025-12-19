import mongoose from "mongoose"
const loginschema=new mongoose.Schema({
    "email":String,
    "password":String
})
const Login=new mongoose.model("Login",loginschema)
export default Login;