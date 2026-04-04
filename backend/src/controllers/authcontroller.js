import { registerUser, loginUser } from "../services/authservice.js";

export const register = async (req, res) => {
  try {
    const user = await registerUser({
      ...req.body,
      role: req.body.role || "viewer",
    });
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const data = await loginUser(req.body);
    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const createAdmin = async (req, res) => {
  try {
    const user = await registerUser({
      ...req.body,
      role: "admin",
    });
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createUser = async (req, res) => {
  try {
    if (!["viewer", "analyst"].includes(req.body.role)) {
      return res.status(400).json({
        message: "only viewer and analyst roles are allowed",
      });
    }
    const user = await registerUser({
      ...req.body,
      role: req.body.role,
    });
    return res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
