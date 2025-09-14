import express from "express";
import Subscriber from "../models/Subscriber.js";

const router = express.Router();

// POST /api/subscribe
router.post("/", async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  try {
    const newSub = new Subscriber({ email });
    await newSub.save();
    res.json({ message: "Subscription successful!", email });
  } catch (err) {
    if (err.code === 11000) {
      res.status(400).json({ message: "Email already subscribed" });
    } else {
      res.status(500).json({ message: "Server error", error: err.message });
    }
  }
});

export default router;
