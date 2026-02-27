import Query from "../models/Query.js";

export const createQuery = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const query = await Query.create({ name, email, subject, message });
    res.status(201).json({ message: "Query submitted successfully", query });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllQueries = async (req, res) => {
  try {
    const queries = await Query.find().sort({ createdAt: -1 });
    res.json(queries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const replyToQuery = async (req, res) => {
  try {
    const { reply } = req.body;

    if (!reply || !reply.trim()) {
      return res.status(400).json({ message: "Reply is required" });
    }

    const query = await Query.findByIdAndUpdate(
      req.params.id,
      {
        ownerReply: reply.trim(),
        status: "replied",
      },
      { new: true }
    );

    if (!query) {
      return res.status(404).json({ message: "Query not found" });
    }

    res.json({ message: "Reply saved", query });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
