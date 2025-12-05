import Student from "../models/Student.js";
import Trainer from "../models/Trainer.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    if (role === "student") {
      const exist = await Student.findOne({ email });
      if (exist) return res.status(400).json({ msg: "Email exists" });

      const hash = await bcrypt.hash(password, 10);
      const student = await Student.create({ name, email, password: hash });
      return res.json({ msg: "Student registered", student });
    } else if (role === "trainer") {
      const exist = await Trainer.findOne({ email });
      if (exist) return res.status(400).json({ msg: "Email exists" });

      const hash = await bcrypt.hash(password, 10);
      const trainer = await Trainer.create({ name, email, password: hash });
      return res.json({ msg: "Trainer registered", trainer });
    } else {
      return res.status(400).json({ msg: "Role required" });
    }
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    let user = await Student.findOne({ email });
    let role = "student";

    if (!user) {
      user = await Trainer.findOne({ email });
      role = "trainer";
    }
    if (!user) return res.status(404).json({ msg: "User not found" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ msg: "Wrong password" });

    const token = jwt.sign({ id: user._id, role }, process.env.JWT_SECRET, { expiresIn: "7d" });
    return res.json({ token, role, name: user.name });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};
