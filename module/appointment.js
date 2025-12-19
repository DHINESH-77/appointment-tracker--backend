import mongoose from "mongoose"
const appointmentschema=new mongoose.Schema({
    appointment:String,
    description:String,
    datetime:String
})
const Appointment=new mongoose.model("Appointment",appointmentschema)
export default Appointment