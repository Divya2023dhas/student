import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name: String,
    email: { type: String, required: true, unique: true },
    password: String
});

export default mongoose.model("Student", studentSchema);