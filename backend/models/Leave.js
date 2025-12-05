import mongoose from "mongoose";

const leaveSchema = new mongoose.Schema({
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
    fromDate: Date,
    toDate: Date,
    reason: String,
    status: { type: String, default: "pending" }
});

export default mongoose.model("Leave", leaveSchema);