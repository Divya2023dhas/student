import Task from "../models/Task.js";

export const createTask = async (req, res) => {
  const { title, description, assignedTo } = req.body;
  const task = await Task.create({
    title,
    description,
    assignedTo,
    assignedBy: req.user.id
  });
  res.json({ msg: "Task assigned", task });
};

export const getTasksForStudent = async (req, res) => {
  const tasks = await Task.find({ assignedTo: req.params.id });
  res.json(tasks);
};
