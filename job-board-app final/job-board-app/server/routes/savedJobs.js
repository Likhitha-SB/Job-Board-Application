const express = require("express");
const SavedJob = require("../models/SavedJob");
const router = express.Router();

// ✅ Save job
router.post("/", async (req, res) => {
  try {
    const saved = new SavedJob(req.body);
    await saved.save();
    res.json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get saved jobs by seeker
router.get("/", async (req, res) => {
  try {
    const { seeker } = req.query;
    const savedJobs = await SavedJob.find({ seekerEmail: seeker }).populate("jobId");
    res.json(savedJobs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Remove saved job
router.delete("/:id", async (req, res) => {
  try {
    await SavedJob.findByIdAndDelete(req.params.id);
    res.json({ message: "Job removed from saved" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
