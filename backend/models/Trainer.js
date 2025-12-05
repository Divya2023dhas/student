import mongoose from "mongoose";

const trainerSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
    role: { type: String, default: "trainer" }
});

export default mongoose.model("Trainer", trainerSchema);