import mongoose from "mongoose";

const diarySchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    date: { type: Date, default: Date.now },
    mood: { type: String, enum: ['happy', 'neutral', 'sad', 'stressed', 'productive', 'excited', 'angry', 'anxious'], required: true },
    tags: [{ type: String }]
});

const Diary = mongoose.model("Diary", diarySchema);
export default Diary;
