const express = require("express");
const Application = require("../models/Application");
const router = express.Router();

// ✅ Apply or Save Job
router.post("/", async (req, res) => {
  try {
    const { jobId, seekerEmail, employerEmail, status } = req.body;

    if (!jobId || !seekerEmail || !employerEmail) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const newApplication = new Application({
      jobId,
      seekerEmail,
      employerEmail,
      status: status || "Applied",
    });

    await newApplication.save();
    res.status(201).json(newApplication);
  } catch (err) {
    console.error("❌ Error saving application:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Get all applications for a seeker
router.get("/:email", async (req, res) => {
  try {
    const apps = await Application.find({
      seekerEmail: req.params.email,
    }).populate("jobId");

    res.json(apps);
  } catch (err) {
    console.error("❌ Error fetching seeker applications:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
