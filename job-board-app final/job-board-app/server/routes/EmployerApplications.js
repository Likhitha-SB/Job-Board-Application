const express = require("express");
const router = express.Router();
const Application = require("../models/Application");

// ✅ Employer’s applications
router.get("/employer/:email", async (req, res) => {
  try {
    const { email } = req.params;
    const applications = await Application.find({ employerEmail: email }).populate("jobId");
    res.json(applications);
  } catch (err) {
    console.error("Error fetching employer applications:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Update application status
router.put("/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const application = await Application.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).populate("jobId");

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.json(application);
  } catch (err) {
    console.error("Error updating status:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
