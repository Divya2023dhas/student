import Leave from "../models/Leave.js";

export const applyLeave = async (req, res) => {
  const leave = await Leave.create({
    student: req.user.id,
    fromDate: req.body.fromDate,
    toDate: req.body.toDate,
    reason: req.body.reason
  });
  res.json({ msg: "Leave applied", leave });
};

export const getMyLeaves = async (req, res) => {
  const leaves = await Leave.find({ student: req.user.id });
  res.json(leaves);
};

export const getAllLeaves = async (req, res) => {
  const leaves = await Leave.find().populate("student", "name email");
  res.json(leaves);
};

export const updateLeaveStatus = async (req, res) => {
  const leave = await Leave.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  res.json({ msg: "Status updated", leave });
};
