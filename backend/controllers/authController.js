import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const signup = async (req, res) => {
  try {
    const { name, username, email, password, photoUrl, address } = req.body;
    const normalizedUsername =
      typeof username === "string" && username.trim() ? username.trim() : undefined;

    const userExists = await User.findOne({ email });
    if (userExists)
      return res.status(400).json({ message: "User already exists" });

    if (normalizedUsername) {
      const usernameTaken = await User.findOne({ username: normalizedUsername });
      if (usernameTaken) {
        return res.status(400).json({ message: "Username already taken" });
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      username: normalizedUsername,
      email,
      password: hashedPassword,
      photoUrl,
      address,
    });

    res.status(201).json({ message: "Signup successful" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        photoUrl: user.photoUrl,
        address: user.address,
        role: user.role,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMe = async (req, res) => {
  try {
    res.json({
      id: req.user._id,
      name: req.user.name,
      username: req.user.username,
      email: req.user.email,
      photoUrl: req.user.photoUrl,
      address: req.user.address,
      role: req.user.role,
      createdAt: req.user.createdAt,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateMe = async (req, res) => {
  try {
    const { name, username, email, photoUrl, address } = req.body;
    const normalizedUsername =
      typeof username === "string" && username.trim() ? username.trim() : undefined;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (email && email !== user.email) {
      const emailExists = await User.findOne({ email, _id: { $ne: user._id } });
      if (emailExists) {
        return res.status(400).json({ message: "Email already in use" });
      }
    }

    if (normalizedUsername && normalizedUsername !== user.username) {
      const usernameExists = await User.findOne({ username: normalizedUsername, _id: { $ne: user._id } });
      if (usernameExists) {
        return res.status(400).json({ message: "Username already taken" });
      }
    }

    user.name = name ?? user.name;
    user.username = normalizedUsername;
    user.email = email ?? user.email;
    user.photoUrl = photoUrl ?? user.photoUrl;
    user.address = address ?? user.address;

    const updated = await user.save();

    res.json({
      message: "Profile updated successfully",
      user: {
        id: updated._id,
        name: updated.name,
        username: updated.username,
        email: updated.email,
        photoUrl: updated.photoUrl,
        address: updated.address,
        role: updated.role,
        createdAt: updated.createdAt,
      },
    });
  } catch (error) {
    if (error?.code === 11000) {
      if (error?.keyPattern?.username) {
        return res.status(400).json({ message: "Username already taken" });
      }
      if (error?.keyPattern?.email) {
        return res.status(400).json({ message: "Email already in use" });
      }
    }
    res.status(500).json({ message: error.message });
  }
};