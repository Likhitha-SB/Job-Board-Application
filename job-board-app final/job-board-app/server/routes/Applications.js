// // // // // // // // // // // const express = require("express");
// // // // // // // // // // // const router = express.Router();
// // // // // // // // // // // const Application = require("../models/Application");
// // // // // // // // // // // const Job = require("../models/Job");

// // // // // // // // // // // // ✅ Apply for a job
// // // // // // // // // // // router.post("/apply", async (req, res) => {
// // // // // // // // // // //   try {
// // // // // // // // // // //     const { jobId, seekerEmail } = req.body;

// // // // // // // // // // //     if (!jobId || !seekerEmail) {
// // // // // // // // // // //       return res.status(400).json({ message: "JobId and seekerEmail required" });
// // // // // // // // // // //     }

// // // // // // // // // // //     const existing = await Application.findOne({ jobId, seekerEmail, status: { $ne: "Saved" } });
// // // // // // // // // // //     if (existing) return res.status(400).json({ message: "Already applied" });

// // // // // // // // // // //     const app = new Application({ jobId, seekerEmail, status: "Pending" });
// // // // // // // // // // //     await app.save();

// // // // // // // // // // //     res.json(app);
// // // // // // // // // // //   } catch (err) {
// // // // // // // // // // //     console.error("Apply error:", err);
// // // // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // // // //   }
// // // // // // // // // // // });

// // // // // // // // // // // // ✅ Save a job
// // // // // // // // // // // router.post("/save", async (req, res) => {
// // // // // // // // // // //   try {
// // // // // // // // // // //     const { jobId, seekerEmail } = req.body;

// // // // // // // // // // //     if (!jobId || !seekerEmail) {
// // // // // // // // // // //       return res.status(400).json({ message: "JobId and seekerEmail required" });
// // // // // // // // // // //     }

// // // // // // // // // // //     const existing = await Application.findOne({ jobId, seekerEmail, status: "Saved" });
// // // // // // // // // // //     if (existing) return res.status(400).json({ message: "Already saved" });

// // // // // // // // // // //     const saved = new Application({ jobId, seekerEmail, status: "Saved" });
// // // // // // // // // // //     await saved.save();

// // // // // // // // // // //     res.json(saved);
// // // // // // // // // // //   } catch (err) {
// // // // // // // // // // //     console.error("Save error:", err);
// // // // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // // // //   }
// // // // // // // // // // // });

// // // // // // // // // // // // ✅ Get all seeker’s applications (applied + saved)
// // // // // // // // // // // router.get("/seeker/:email", async (req, res) => {
// // // // // // // // // // //   try {
// // // // // // // // // // //     const apps = await Application.find({ seekerEmail: req.params.email }).populate("jobId");
// // // // // // // // // // //     res.json(apps);
// // // // // // // // // // //   } catch (err) {
// // // // // // // // // // //     console.error("Seeker fetch error:", err);
// // // // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // // // //   }
// // // // // // // // // // // });

// // // // // // // // // // // // ✅ Get applications for employer (by employer email, not jobId!)
// // // // // // // // // // // router.get("/employer/:email", async (req, res) => {
// // // // // // // // // // //   try {
// // // // // // // // // // //     // Find all jobs posted by this employer
// // // // // // // // // // //     const jobs = await Job.find({ postedBy: req.params.email });
// // // // // // // // // // //     const jobIds = jobs.map(j => j._id);

// // // // // // // // // // //     // Find applications for those jobs (ignore saved)
// // // // // // // // // // //     const apps = await Application.find({ jobId: { $in: jobIds }, status: { $ne: "Saved" } })
// // // // // // // // // // //       .populate("jobId");

// // // // // // // // // // //     res.json(apps);
// // // // // // // // // // //   } catch (err) {
// // // // // // // // // // //     console.error("Employer fetch error:", err);
// // // // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // // // //   }
// // // // // // // // // // // });

// // // // // // // // // // // // ✅ Update application status (Accept / Reject)
// // // // // // // // // // // router.put("/:id", async (req, res) => {
// // // // // // // // // // //   try {
// // // // // // // // // // //     const { status } = req.body;
// // // // // // // // // // //     const updated = await Application.findByIdAndUpdate(
// // // // // // // // // // //       req.params.id,
// // // // // // // // // // //       { status },
// // // // // // // // // // //       { new: true }
// // // // // // // // // // //     );
// // // // // // // // // // //     res.json(updated);
// // // // // // // // // // //   } catch (err) {
// // // // // // // // // // //     console.error("Update status error:", err);
// // // // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // // // //   }
// // // // // // // // // // // });

// // // // // // // // // // // module.exports = router;














// // // // // // // // // // // // // // // // const express = require("express");
// // // // // // // // // // // // // // // // const router = express.Router();
// // // // // // // // // // // // // // // // const mongoose = require("mongoose");
// // // // // // // // // // // // // // // // const Application = require("../models/Application");
// // // // // // // // // // // // // // // // const Job = require("../models/Job");

// // // // // // // // // // // // // // // // // Apply for a job
// // // // // // // // // // // // // // // // router.post("/apply", async (req, res) => {
// // // // // // // // // // // // // // // //   try {
// // // // // // // // // // // // // // // //     const { jobId, seekerEmail } = req.body;

// // // // // // // // // // // // // // // //     if (!jobId || !seekerEmail) {
// // // // // // // // // // // // // // // //       return res.status(400).json({ message: "JobId and seekerEmail required" });
// // // // // // // // // // // // // // // //     }

// // // // // // // // // // // // // // // //     const existing = await Application.findOne({
// // // // // // // // // // // // // // // //       jobId,
// // // // // // // // // // // // // // // //       seekerEmail,
// // // // // // // // // // // // // // // //       status: { $ne: "Saved" },
// // // // // // // // // // // // // // // //     });
// // // // // // // // // // // // // // // //     if (existing) return res.status(400).json({ message: "Already applied" });

// // // // // // // // // // // // // // // //     const app = new Application({
// // // // // // // // // // // // // // // //       jobId: mongoose.Types.ObjectId(jobId), // ✅ ensure ObjectId
// // // // // // // // // // // // // // // //       seekerEmail,
// // // // // // // // // // // // // // // //       status: "Pending",
// // // // // // // // // // // // // // // //     });

// // // // // // // // // // // // // // // //     await app.save();
// // // // // // // // // // // // // // // //     res.json(app);
// // // // // // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // // // // // //     console.error("Apply error:", err);
// // // // // // // // // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // // // Save a job
// // // // // // // // // // // // // // // // router.post("/save", async (req, res) => {
// // // // // // // // // // // // // // // //   try {
// // // // // // // // // // // // // // // //     const { jobId, seekerEmail } = req.body;
// // // // // // // // // // // // // // // //     if (!jobId || !seekerEmail) return res.status(400).json({ message: "JobId and seekerEmail required" });

// // // // // // // // // // // // // // // //     const existing = await Application.findOne({ jobId, seekerEmail, status: "Saved" });
// // // // // // // // // // // // // // // //     if (existing) return res.status(400).json({ message: "Already saved" });

// // // // // // // // // // // // // // // //     const saved = new Application({ jobId: mongoose.Types.ObjectId(jobId), seekerEmail, status: "Saved" });
// // // // // // // // // // // // // // // //     await saved.save();
// // // // // // // // // // // // // // // //     res.json(saved);
// // // // // // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // // // // // //     console.error("Save error:", err);
// // // // // // // // // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // // // Get applications for employer
// // // // // // // // // // // // // // // // router.get("/employer/:email", async (req, res) => {
// // // // // // // // // // // // // // // //   try {
// // // // // // // // // // // // // // // //     const jobs = await Job.find({ postedBy: req.params.email });
// // // // // // // // // // // // // // // //     const jobIds = jobs.map(j => j._id);

// // // // // // // // // // // // // // // //     const apps = await Application.find({ jobId: { $in: jobIds }, status: { $ne: "Saved" } })
// // // // // // // // // // // // // // // //       .populate("jobId"); // ✅ populate jobId to get job details

// // // // // // // // // // // // // // // //     res.json(apps);
// // // // // // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // // // // // //     console.error("Employer fetch error:", err);
// // // // // // // // // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // // // Update application status
// // // // // // // // // // // // // // // // router.put("/:id", async (req, res) => {
// // // // // // // // // // // // // // // //   try {
// // // // // // // // // // // // // // // //     const { status } = req.body;
// // // // // // // // // // // // // // // //     const updated = await Application.findByIdAndUpdate(req.params.id, { status }, { new: true });
// // // // // // // // // // // // // // // //     res.json(updated);
// // // // // // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // // // // // //     console.error("Update status error:", err);
// // // // // // // // // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // // module.exports = router;











// // // // // // // // // // // // // // //working

// // // // // // // // // // // // // // // const express = require("express");
// // // // // // // // // // // // // // // const router = express.Router();
// // // // // // // // // // // // // // // const mongoose = require("mongoose");
// // // // // // // // // // // // // // // const Application = require("../models/Application");
// // // // // // // // // // // // // // // const Job = require("../models/Job");

// // // // // // // // // // // // // // // // Apply for a job
// // // // // // // // // // // // // // // router.post("/apply", async (req, res) => {
// // // // // // // // // // // // // // //   try {
// // // // // // // // // // // // // // //     const { jobId, seekerEmail } = req.body;

// // // // // // // // // // // // // // //     if (!jobId || !seekerEmail) {
// // // // // // // // // // // // // // //       return res.status(400).json({ message: "JobId and seekerEmail required" });
// // // // // // // // // // // // // // //     }

// // // // // // // // // // // // // // //     // ✅ Validate jobId before converting
// // // // // // // // // // // // // // //     if (!mongoose.Types.ObjectId.isValid(jobId)) {
// // // // // // // // // // // // // // //       return res.status(400).json({ message: "Invalid JobId" });
// // // // // // // // // // // // // // //     }

// // // // // // // // // // // // // // //     const existing = await Application.findOne({
// // // // // // // // // // // // // // //       jobId,
// // // // // // // // // // // // // // //       seekerEmail,
// // // // // // // // // // // // // // //       status: { $ne: "Saved" },
// // // // // // // // // // // // // // //     });
// // // // // // // // // // // // // // //     if (existing) {
// // // // // // // // // // // // // // //       return res.status(400).json({ message: "Already applied" });
// // // // // // // // // // // // // // //     }

// // // // // // // // // // // // // // //     const app = new Application({
// // // // // // // // // // // // // // //       jobId: new mongoose.Types.ObjectId(jobId),
// // // // // // // // // // // // // // //       seekerEmail,
// // // // // // // // // // // // // // //       status: "Pending",
// // // // // // // // // // // // // // //     });

// // // // // // // // // // // // // // //     await app.save();
// // // // // // // // // // // // // // //     res.json(app);
// // // // // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // // // // //     console.error("Apply error:", err);
// // // // // // // // // // // // // // //     res.status(500).json({ message: err.message || "Server error" }); // ✅ send real error
// // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // // Save a job
// // // // // // // // // // // // // // // router.post("/save", async (req, res) => {
// // // // // // // // // // // // // // //   try {
// // // // // // // // // // // // // // //     const { jobId, seekerEmail } = req.body;

// // // // // // // // // // // // // // //     if (!jobId || !seekerEmail) {
// // // // // // // // // // // // // // //       return res.status(400).json({ message: "JobId and seekerEmail required" });
// // // // // // // // // // // // // // //     }

// // // // // // // // // // // // // // //     if (!mongoose.Types.ObjectId.isValid(jobId)) {
// // // // // // // // // // // // // // //       return res.status(400).json({ message: "Invalid JobId" });
// // // // // // // // // // // // // // //     }

// // // // // // // // // // // // // // //     const existing = await Application.findOne({
// // // // // // // // // // // // // // //       jobId,
// // // // // // // // // // // // // // //       seekerEmail,
// // // // // // // // // // // // // // //       status: "Saved",
// // // // // // // // // // // // // // //     });
// // // // // // // // // // // // // // //     if (existing) {
// // // // // // // // // // // // // // //       return res.status(400).json({ message: "Already saved" });
// // // // // // // // // // // // // // //     }

// // // // // // // // // // // // // // //     const saved = new Application({
// // // // // // // // // // // // // // //       jobId: new mongoose.Types.ObjectId(jobId),
// // // // // // // // // // // // // // //       seekerEmail,
// // // // // // // // // // // // // // //       status: "Saved",
// // // // // // // // // // // // // // //     });

// // // // // // // // // // // // // // //     await saved.save();
// // // // // // // // // // // // // // //     res.json(saved);
// // // // // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // // // // //     console.error("Save error:", err);
// // // // // // // // // // // // // // //     res.status(500).json({ message: err.message || "Server error" });
// // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // // Get applications for employer
// // // // // // // // // // // // // // // router.get("/employer/:email", async (req, res) => {
// // // // // // // // // // // // // // //   try {
// // // // // // // // // // // // // // //     const jobs = await Job.find({ postedBy: req.params.email });
// // // // // // // // // // // // // // //     const jobIds = jobs.map((j) => j._id);

// // // // // // // // // // // // // // //     const apps = await Application.find({
// // // // // // // // // // // // // // //       jobId: { $in: jobIds },
// // // // // // // // // // // // // // //       status: { $ne: "Saved" },
// // // // // // // // // // // // // // //     }).populate("jobId");

// // // // // // // // // // // // // // //     res.json(apps);
// // // // // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // // // // //     console.error("Employer fetch error:", err);
// // // // // // // // // // // // // // //     res.status(500).json({ message: err.message || "Server error" });
// // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // // Update application status
// // // // // // // // // // // // // // // router.put("/:id", async (req, res) => {
// // // // // // // // // // // // // // //   try {
// // // // // // // // // // // // // // //     const { status } = req.body;

// // // // // // // // // // // // // // //     if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
// // // // // // // // // // // // // // //       return res.status(400).json({ message: "Invalid Application ID" });
// // // // // // // // // // // // // // //     }

// // // // // // // // // // // // // // //     const updated = await Application.findByIdAndUpdate(
// // // // // // // // // // // // // // //       req.params.id,
// // // // // // // // // // // // // // //       { status },
// // // // // // // // // // // // // // //       { new: true }
// // // // // // // // // // // // // // //     );

// // // // // // // // // // // // // // //     if (!updated) {
// // // // // // // // // // // // // // //       return res.status(404).json({ message: "Application not found" });
// // // // // // // // // // // // // // //     }

// // // // // // // // // // // // // // //     res.json(updated);
// // // // // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // // // // //     console.error("Update status error:", err);
// // // // // // // // // // // // // // //     res.status(500).json({ message: err.message || "Server error" });
// // // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // module.exports = router;








// // // // // // // // // // // // // // const express = require("express");
// // // // // // // // // // // // // // const router = express.Router();
// // // // // // // // // // // // // // const mongoose = require("mongoose");
// // // // // // // // // // // // // // const Application = require("../models/Application");
// // // // // // // // // // // // // // const Job = require("../models/Job");

// // // // // // // // // // // // // // // Apply for a job
// // // // // // // // // // // // // // router.post("/apply", async (req, res) => {
// // // // // // // // // // // // // //   try {
// // // // // // // // // // // // // //     const { jobId, seekerEmail } = req.body;

// // // // // // // // // // // // // //     if (!jobId || !seekerEmail) {
// // // // // // // // // // // // // //       return res.status(400).json({ message: "JobId and seekerEmail required" });
// // // // // // // // // // // // // //     }

// // // // // // // // // // // // // //     if (!mongoose.Types.ObjectId.isValid(jobId)) {
// // // // // // // // // // // // // //       return res.status(400).json({ message: "Invalid JobId" });
// // // // // // // // // // // // // //     }

// // // // // // // // // // // // // //     // Check if already applied
// // // // // // // // // // // // // //     const existing = await Application.findOne({
// // // // // // // // // // // // // //       jobId,
// // // // // // // // // // // // // //       seekerEmail,
// // // // // // // // // // // // // //       status: { $ne: "Saved" },
// // // // // // // // // // // // // //     });

// // // // // // // // // // // // // //     if (existing) {
// // // // // // // // // // // // // //       return res.status(400).json({ message: "Already applied" });
// // // // // // // // // // // // // //     }

// // // // // // // // // // // // // //     const app = new Application({
// // // // // // // // // // // // // //       jobId,
// // // // // // // // // // // // // //       seekerEmail,
// // // // // // // // // // // // // //       status: "Pending", // ✅ applied job status
// // // // // // // // // // // // // //     });

// // // // // // // // // // // // // //     await app.save();
// // // // // // // // // // // // // //     const populated = await app.populate("jobId");
// // // // // // // // // // // // // //     res.json(populated);
// // // // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // // // //     console.error("Apply error:", err);
// // // // // // // // // // // // // //     res.status(500).json({ message: err.message || "Server error" });
// // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // Save a job
// // // // // // // // // // // // // // router.post("/save", async (req, res) => {
// // // // // // // // // // // // // //   try {
// // // // // // // // // // // // // //     const { jobId, seekerEmail } = req.body;

// // // // // // // // // // // // // //     if (!jobId || !seekerEmail) {
// // // // // // // // // // // // // //       return res.status(400).json({ message: "JobId and seekerEmail required" });
// // // // // // // // // // // // // //     }

// // // // // // // // // // // // // //     if (!mongoose.Types.ObjectId.isValid(jobId)) {
// // // // // // // // // // // // // //       return res.status(400).json({ message: "Invalid JobId" });
// // // // // // // // // // // // // //     }

// // // // // // // // // // // // // //     const existing = await Application.findOne({
// // // // // // // // // // // // // //       jobId,
// // // // // // // // // // // // // //       seekerEmail,
// // // // // // // // // // // // // //       status: "Saved",
// // // // // // // // // // // // // //     });

// // // // // // // // // // // // // //     if (existing) {
// // // // // // // // // // // // // //       return res.status(400).json({ message: "Already saved" });
// // // // // // // // // // // // // //     }

// // // // // // // // // // // // // //     const saved = new Application({
// // // // // // // // // // // // // //       jobId,
// // // // // // // // // // // // // //       seekerEmail,
// // // // // // // // // // // // // //       status: "Saved",
// // // // // // // // // // // // // //     });

// // // // // // // // // // // // // //     await saved.save();
// // // // // // // // // // // // // //     const populated = await saved.populate("jobId");
// // // // // // // // // // // // // //     res.json(populated);
// // // // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // // // //     console.error("Save error:", err);
// // // // // // // // // // // // // //     res.status(500).json({ message: err.message || "Server error" });
// // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // ✅ Fetch all applications of a seeker
// // // // // // // // // // // // // // router.get("/seeker/:email", async (req, res) => {
// // // // // // // // // // // // // //   try {
// // // // // // // // // // // // // //     const apps = await Application.find({ seekerEmail: req.params.email })
// // // // // // // // // // // // // //       .populate("jobId");
// // // // // // // // // // // // // //     res.json(apps);
// // // // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // // // //     console.error("Seeker fetch error:", err);
// // // // // // // // // // // // // //     res.status(500).json({ message: err.message || "Server error" });
// // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // Employer view: fetch applicants for their jobs
// // // // // // // // // // // // // // router.get("/employer/:email", async (req, res) => {
// // // // // // // // // // // // // //   try {
// // // // // // // // // // // // // //     const jobs = await Job.find({ postedBy: req.params.email });
// // // // // // // // // // // // // //     const jobIds = jobs.map((j) => j._id);

// // // // // // // // // // // // // //     const apps = await Application.find({
// // // // // // // // // // // // // //       jobId: { $in: jobIds },
// // // // // // // // // // // // // //       status: { $ne: "Saved" },
// // // // // // // // // // // // // //     }).populate("jobId");

// // // // // // // // // // // // // //     res.json(apps);
// // // // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // // // //     console.error("Employer fetch error:", err);
// // // // // // // // // // // // // //     res.status(500).json({ message: err.message || "Server error" });
// // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // });

// // // // // // // // // // // // // // // Update application status
// // // // // // // // // // // // // // router.put("/:id", async (req, res) => {
// // // // // // // // // // // // // //   try {
// // // // // // // // // // // // // //     const { status } = req.body;

// // // // // // // // // // // // // //     if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
// // // // // // // // // // // // // //       return res.status(400).json({ message: "Invalid Application ID" });
// // // // // // // // // // // // // //     }

// // // // // // // // // // // // // //     const updated = await Application.findByIdAndUpdate(
// // // // // // // // // // // // // //       req.params.id,
// // // // // // // // // // // // // //       { status },
// // // // // // // // // // // // // //       { new: true }
// // // // // // // // // // // // // //     ).populate("jobId");

// // // // // // // // // // // // // //     if (!updated) {
// // // // // // // // // // // // // //       return res.status(404).json({ message: "Application not found" });
// // // // // // // // // // // // // //     }

// // // // // // // // // // // // // //     res.json(updated);
// // // // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // // // //     console.error("Update status error:", err);
// // // // // // // // // // // // // //     res.status(500).json({ message: err.message || "Server error" });
// // // // // // // // // // // // // //   }
// // // // // // // // // // // // // // });

// // // // // // // // // // // // // // module.exports = router;








// // // // // // // // // // // // // const express = require("express");
// // // // // // // // // // // // // const Application = require("../models/Application"); // ✅ make sure model path is correct

// // // // // // // // // // // // // const router = express.Router();

// // // // // // // // // // // // // /**
// // // // // // // // // // // // //  * 📌 Apply for a job
// // // // // // // // // // // // //  */
// // // // // // // // // // // // // router.post("/apply", async (req, res) => {
// // // // // // // // // // // // //   try {
// // // // // // // // // // // // //     const { jobId, seekerEmail } = req.body;

// // // // // // // // // // // // //     // prevent duplicate applications
// // // // // // // // // // // // //     const existing = await Application.findOne({ jobId, seekerEmail, status: "Applied" });
// // // // // // // // // // // // //     if (existing) {
// // // // // // // // // // // // //       return res.status(400).json({ message: "Already applied for this job" });
// // // // // // // // // // // // //     }

// // // // // // // // // // // // //     const newApp = new Application({
// // // // // // // // // // // // //       jobId,
// // // // // // // // // // // // //       seekerEmail,
// // // // // // // // // // // // //       status: "Applied",
// // // // // // // // // // // // //     });

// // // // // // // // // // // // //     await newApp.save();
// // // // // // // // // // // // //     res.status(201).json({ message: "Job applied successfully", application: newApp });
// // // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // // //     console.error("❌ Apply error:", err);
// // // // // // // // // // // // //     res.status(500).json({ message: err.message || "Server error" });
// // // // // // // // // // // // //   }
// // // // // // // // // // // // // });

// // // // // // // // // // // // // /**
// // // // // // // // // // // // //  * 📌 Save a job
// // // // // // // // // // // // //  */
// // // // // // // // // // // // // router.post("/", async (req, res) => {
// // // // // // // // // // // // //   try {
// // // // // // // // // // // // //     const { jobId, seekerEmail, status } = req.body;

// // // // // // // // // // // // //     if (!jobId || !seekerEmail) {
// // // // // // // // // // // // //       return res.status(400).json({ message: "Missing required fields" });
// // // // // // // // // // // // //     }

// // // // // // // // // // // // //     const application = new Application({
// // // // // // // // // // // // //       jobId,
// // // // // // // // // // // // //       seekerEmail,
// // // // // // // // // // // // //       status,
// // // // // // // // // // // // //     });

// // // // // // // // // // // // //     await application.save();
// // // // // // // // // // // // //     res.status(201).json(application);
// // // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // // //     console.error("Application creation error:", err);
// // // // // // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // // // // // //   }
// // // // // // // // // // // // // });


// // // // // // // // // // // // // /**
// // // // // // // // // // // // //  * 📌 Get seeker applications (applied + saved)
// // // // // // // // // // // // //  */
// // // // // // // // // // // // // router.get("/seeker/:email", async (req, res) => {
// // // // // // // // // // // // //   try {
// // // // // // // // // // // // //     const apps = await Application.find({ seekerEmail: req.params.email })
// // // // // // // // // // // // //       .populate("jobId"); // ✅ so you get job details
// // // // // // // // // // // // //     res.json(apps);
// // // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // // //     console.error("Seeker fetch error:", err);
// // // // // // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // // // // // //   }
// // // // // // // // // // // // // });


// // // // // // // // // // // // // module.exports = router;











// // // // // // // // // // // // const express = require("express");
// // // // // // // // // // // // const Application = require("../models/Application");

// // // // // // // // // // // // const router = express.Router();

// // // // // // // // // // // // /**
// // // // // // // // // // // //  * 📌 Apply for a job
// // // // // // // // // // // //  */
// // // // // // // // // // // // router.post("/apply", async (req, res) => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     const { jobId, seekerId } = req.body;

// // // // // // // // // // // //     const existing = await Application.findOne({ jobId, seekerId, status: "Applied" });
// // // // // // // // // // // //     if (existing) {
// // // // // // // // // // // //       return res.status(400).json({ message: "Already applied for this job" });
// // // // // // // // // // // //     }

// // // // // // // // // // // //     const newApp = new Application({ jobId, seekerId, status: "Applied" });
// // // // // // // // // // // //     await newApp.save();
// // // // // // // // // // // //     res.status(201).json({ message: "Job applied successfully", application: newApp });
// // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // //     console.error("❌ Apply error:", err);
// // // // // // // // // // // //     res.status(500).json({ message: err.message || "Server error" });
// // // // // // // // // // // //   }
// // // // // // // // // // // // });

// // // // // // // // // // // // /**
// // // // // // // // // // // //  * 📌 Save a job
// // // // // // // // // // // //  */
// // // // // // // // // // // // router.post("/save", async (req, res) => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     const { jobId, seekerId } = req.body;

// // // // // // // // // // // //     const existing = await Application.findOne({ jobId, seekerId, status: "Saved" });
// // // // // // // // // // // //     if (existing) {
// // // // // // // // // // // //       return res.status(400).json({ message: "Already saved this job" });
// // // // // // // // // // // //     }

// // // // // // // // // // // //     const newApp = new Application({ jobId, seekerId, status: "Saved" });
// // // // // // // // // // // //     await newApp.save();
// // // // // // // // // // // //     res.status(201).json({ message: "Job saved successfully", application: newApp });
// // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // //     console.error("❌ Save error:", err);
// // // // // // // // // // // //     res.status(500).json({ message: err.message || "Server error" });
// // // // // // // // // // // //   }
// // // // // // // // // // // // });

// // // // // // // // // // // // /**
// // // // // // // // // // // //  * 📌 Get seeker applications
// // // // // // // // // // // //  */
// // // // // // // // // // // // router.get("/seeker/:id", async (req, res) => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     const apps = await Application.find({ seekerId: req.params.id }).populate("jobId");
// // // // // // // // // // // //     res.json(apps);
// // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // //     console.error("❌ Seeker fetch error:", err);
// // // // // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // // // // //   }
// // // // // // // // // // // // });

// // // // // // // // // // // // module.exports = router;
// // // // // // // // // // // // // 






// // // // // // // // // // // //first

// // // // // // // // // // // // const express = require("express");
// // // // // // // // // // // // const Application = require("../models/Application");
// // // // // // // // // // // // const authMiddleware = require("../middleware/authMiddleware");

// // // // // // // // // // // // const router = express.Router();

// // // // // // // // // // // // /**
// // // // // // // // // // // //  * 📌 Apply for a job
// // // // // // // // // // // //  */
// // // // // // // // // // // // router.post("/apply", authMiddleware, async (req, res) => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     const { jobId } = req.body;
// // // // // // // // // // // //     const seekerId = req.user.id; // ✅ get from token

// // // // // // // // // // // //     const existing = await Application.findOne({ jobId, seekerId, status: "Applied" });
// // // // // // // // // // // //     if (existing) {
// // // // // // // // // // // //       return res.status(400).json({ message: "Already applied for this job" });
// // // // // // // // // // // //     }

// // // // // // // // // // // //     const newApp = new Application({ jobId, seekerId, status: "Applied" });
// // // // // // // // // // // //     await newApp.save();
// // // // // // // // // // // //     res.status(201).json({ message: "Job applied successfully", application: newApp });
// // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // //     console.error("❌ Apply error:", err);
// // // // // // // // // // // //     res.status(500).json({ message: err.message || "Server error" });
// // // // // // // // // // // //   }
// // // // // // // // // // // // });

// // // // // // // // // // // // /**
// // // // // // // // // // // //  * 📌 Save a job
// // // // // // // // // // // //  */
// // // // // // // // // // // // router.post("/save", authMiddleware, async (req, res) => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     const { jobId } = req.body;
// // // // // // // // // // // //     const seekerId = req.user.id; // ✅ get from token

// // // // // // // // // // // //     const existing = await Application.findOne({ jobId, seekerId, status: "Saved" });
// // // // // // // // // // // //     if (existing) {
// // // // // // // // // // // //       return res.status(400).json({ message: "Already saved this job" });
// // // // // // // // // // // //     }

// // // // // // // // // // // //     const newApp = new Application({ jobId, seekerId, status: "Saved" });
// // // // // // // // // // // //     await newApp.save();
// // // // // // // // // // // //     res.status(201).json({ message: "Job saved successfully", application: newApp });
// // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // //     console.error("❌ Save error:", err);
// // // // // // // // // // // //     res.status(500).json({ message: err.message || "Server error" });
// // // // // // // // // // // //   }
// // // // // // // // // // // // });

// // // // // // // // // // // // /**
// // // // // // // // // // // //  * 📌 Get seeker applications
// // // // // // // // // // // //  */
// // // // // // // // // // // // router.get("/seeker/:id", authMiddleware, async (req, res) => {
// // // // // // // // // // // //   try {
// // // // // // // // // // // //     const seekerId = req.user.id; // ✅ ignore :id, always use token
// // // // // // // // // // // //     const apps = await Application.find({ seekerId }).populate("jobId");
// // // // // // // // // // // //     res.json(apps);
// // // // // // // // // // // //   } catch (err) {
// // // // // // // // // // // //     console.error("❌ Seeker fetch error:", err);
// // // // // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // // // // //   }
// // // // // // // // // // // // });

// // // // // // // // // // // // module.exports = router;






// // // // // // // // // // // const express = require("express");
// // // // // // // // // // // const Application = require("../models/Application");
// // // // // // // // // // // const authMiddleware = require("../middleware/authMiddleware");

// // // // // // // // // // // const router = express.Router();

// // // // // // // // // // // /**
// // // // // // // // // // //  * 📌 Apply for a job
// // // // // // // // // // //  */
// // // // // // // // // // // router.post("/apply", authMiddleware, async (req, res) => {
// // // // // // // // // // //   try {
// // // // // // // // // // //     console.log("🟢 [APPLY] Body received:", req.body);
// // // // // // // // // // //     console.log("🟢 [APPLY] User from token:", req.user);

// // // // // // // // // // //     const { jobId } = req.body;
// // // // // // // // // // //     const seekerId = req.user?.id; // ✅ must come from token

// // // // // // // // // // //     if (!jobId) {
// // // // // // // // // // //       return res.status(400).json({ message: "JobId is required" });
// // // // // // // // // // //     }
// // // // // // // // // // //     if (!seekerId) {
// // // // // // // // // // //       return res.status(400).json({ message: "No seekerId found in token" });
// // // // // // // // // // //     }

// // // // // // // // // // //     const existing = await Application.findOne({ jobId, seekerId, status: "Applied" });
// // // // // // // // // // //     if (existing) {
// // // // // // // // // // //       return res.status(400).json({ message: "Already applied for this job" });
// // // // // // // // // // //     }

// // // // // // // // // // //     const newApp = new Application({ jobId, seekerId, status: "Applied" });
// // // // // // // // // // //     await newApp.save();

// // // // // // // // // // //     console.log("✅ [APPLY] Application saved:", newApp);

// // // // // // // // // // //     res.status(201).json({ message: "Job applied successfully", application: newApp });
// // // // // // // // // // //   } catch (err) {
// // // // // // // // // // //     console.error("❌ [APPLY] Error:", err);
// // // // // // // // // // //     res.status(500).json({ message: err.message || "Server error" });
// // // // // // // // // // //   }
// // // // // // // // // // // });

// // // // // // // // // // // /**
// // // // // // // // // // //  * 📌 Save a job
// // // // // // // // // // //  */
// // // // // // // // // // // router.post("/save", authMiddleware, async (req, res) => {
// // // // // // // // // // //   try {
// // // // // // // // // // //     console.log("🟢 [SAVE] Body received:", req.body);
// // // // // // // // // // //     console.log("🟢 [SAVE] User from token:", req.user);

// // // // // // // // // // //     const { jobId } = req.body;
// // // // // // // // // // //     const seekerId = req.user?.id;

// // // // // // // // // // //     if (!jobId) {
// // // // // // // // // // //       return res.status(400).json({ message: "JobId is required" });
// // // // // // // // // // //     }
// // // // // // // // // // //     if (!seekerId) {
// // // // // // // // // // //       return res.status(400).json({ message: "No seekerId found in token" });
// // // // // // // // // // //     }

// // // // // // // // // // //     const existing = await Application.findOne({ jobId, seekerId, status: "Saved" });
// // // // // // // // // // //     if (existing) {
// // // // // // // // // // //       return res.status(400).json({ message: "Already saved this job" });
// // // // // // // // // // //     }

// // // // // // // // // // //     const newApp = new Application({ jobId, seekerId, status: "Saved" });
// // // // // // // // // // //     await newApp.save();

// // // // // // // // // // //     console.log("✅ [SAVE] Job saved:", newApp);

// // // // // // // // // // //     res.status(201).json({ message: "Job saved successfully", application: newApp });
// // // // // // // // // // //   } catch (err) {
// // // // // // // // // // //     console.error("❌ [SAVE] Error:", err);
// // // // // // // // // // //     res.status(500).json({ message: err.message || "Server error" });
// // // // // // // // // // //   }
// // // // // // // // // // // });

// // // // // // // // // // // /**
// // // // // // // // // // //  * 📌 Get seeker applications
// // // // // // // // // // //  */
// // // // // // // // // // // router.get("/seeker/:id", authMiddleware, async (req, res) => {
// // // // // // // // // // //   try {
// // // // // // // // // // //     console.log("🟢 [FETCH] Seeker from token:", req.user);

// // // // // // // // // // //     const seekerId = req.user?.id; // ✅ ignore :id param
// // // // // // // // // // //     if (!seekerId) {
// // // // // // // // // // //       return res.status(400).json({ message: "No seekerId found in token" });
// // // // // // // // // // //     }

// // // // // // // // // // //     const apps = await Application.find({ seekerId }).populate("jobId");

// // // // // // // // // // //     console.log("✅ [FETCH] Applications found:", apps.length);

// // // // // // // // // // //     res.json(apps);
// // // // // // // // // // //   } catch (err) {
// // // // // // // // // // //     console.error("❌ [FETCH] Error:", err);
// // // // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // // // //   }
// // // // // // // // // // // });

// // // // // // // // // // // module.exports = router;


// // // // // // // // // // const express = require("express");
// // // // // // // // // // const Application = require("../models/Application");

// // // // // // // // // // const router = express.Router();

// // // // // // // // // // /**
// // // // // // // // // //  * 📌 Apply for a job (without token)
// // // // // // // // // //  */
// // // // // // // // // // router.post("/apply", async (req, res) => {
// // // // // // // // // //   try {
// // // // // // // // // //     const { jobId, seekerEmail } = req.body;
// // // // // // // // // //     if (!jobId || !seekerEmail) {
// // // // // // // // // //       return res.status(400).json({ message: "Job ID and seeker email required" });
// // // // // // // // // //     }

// // // // // // // // // //     // ✅ Check if already applied
// // // // // // // // // //     const existing = await Application.findOne({ jobId, seekerEmail, status: "Applied" });
// // // // // // // // // //     if (existing) {
// // // // // // // // // //       return res.status(400).json({ message: "Already applied for this job" });
// // // // // // // // // //     }

// // // // // // // // // //     const newApp = new Application({ jobId, seekerEmail, status: "Applied" });
// // // // // // // // // //     await newApp.save();
// // // // // // // // // //     res.status(201).json({ message: "Job applied successfully", application: newApp });
// // // // // // // // // //   } catch (err) {
// // // // // // // // // //     console.error("❌ Apply error:", err);
// // // // // // // // // //     res.status(500).json({ message: err.message || "Server error" });
// // // // // // // // // //   }
// // // // // // // // // // });

// // // // // // // // // // /**
// // // // // // // // // //  * 📌 Save a job (without token)
// // // // // // // // // //  */
// // // // // // // // // // router.post("/save", async (req, res) => {
// // // // // // // // // //   try {
// // // // // // // // // //     const { jobId, seekerEmail } = req.body;
// // // // // // // // // //     if (!jobId || !seekerEmail) {
// // // // // // // // // //       return res.status(400).json({ message: "Job ID and seeker email required" });
// // // // // // // // // //     }

// // // // // // // // // //     // ✅ Check if already saved
// // // // // // // // // //     const existing = await Application.findOne({ jobId, seekerEmail, status: "Saved" });
// // // // // // // // // //     if (existing) {
// // // // // // // // // //       return res.status(400).json({ message: "Already saved this job" });
// // // // // // // // // //     }

// // // // // // // // // //     const newApp = new Application({ jobId, seekerEmail, status: "Saved" });
// // // // // // // // // //     await newApp.save();
// // // // // // // // // //     res.status(201).json({ message: "Job saved successfully", application: newApp });
// // // // // // // // // //   } catch (err) {
// // // // // // // // // //     console.error("❌ Save error:", err);
// // // // // // // // // //     res.status(500).json({ message: err.message || "Server error" });
// // // // // // // // // //   }
// // // // // // // // // // });

// // // // // // // // // // /**
// // // // // // // // // //  * 📌 Get all applications for a seeker
// // // // // // // // // //  */
// // // // // // // // // // router.get("/seeker/:email", async (req, res) => {
// // // // // // // // // //   try {
// // // // // // // // // //     const seekerEmail = req.params.email;
// // // // // // // // // //     if (!seekerEmail) {
// // // // // // // // // //       return res.status(400).json({ message: "Seeker email required" });
// // // // // // // // // //     }

// // // // // // // // // //     const apps = await Application.find({ seekerEmail }).populate("jobId");
// // // // // // // // // //     res.json(apps);
// // // // // // // // // //   } catch (err) {
// // // // // // // // // //     console.error("❌ Seeker fetch error:", err);
// // // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // // //   }
// // // // // // // // // // });

// // // // // // // // // // module.exports = router;







// // // // // // // // // //workinh

// // // // // // // // // // // server/routes/applications.js
// // // // // // // // // const express = require("express");
// // // // // // // // // const router = express.Router();
// // // // // // // // // const Application = require("../models/Application");
// // // // // // // // // const Job = require("../models/Job");

// // // // // // // // // // ✅ Apply for a job
// // // // // // // // // router.post("/apply", async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     const { jobId, seekerEmail } = req.body;

// // // // // // // // //     if (!jobId || !seekerEmail) {
// // // // // // // // //       return res.status(400).json({ message: "JobId and seekerEmail required" });
// // // // // // // // //     }

// // // // // // // // //     // Check if already applied (not saved)
// // // // // // // // //     const existing = await Application.findOne({ jobId, seekerEmail, status: { $ne: "Saved" } });
// // // // // // // // //     if (existing) return res.status(400).json({ message: "Already applied" });

// // // // // // // // //     const app = new Application({ jobId, seekerEmail, status: "Pending" });
// // // // // // // // //     await app.save();

// // // // // // // // //     res.json(app);
// // // // // // // // //   } catch (err) {
// // // // // // // // //     console.error("❌ Apply error:", err);
// // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // ✅ Save a job
// // // // // // // // // router.post("/save", async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     const { jobId, seekerEmail } = req.body;

// // // // // // // // //     if (!jobId || !seekerEmail) {
// // // // // // // // //       return res.status(400).json({ message: "JobId and seekerEmail required" });
// // // // // // // // //     }

// // // // // // // // //     const existing = await Application.findOne({ jobId, seekerEmail, status: "Saved" });
// // // // // // // // //     if (existing) return res.status(400).json({ message: "Already saved" });

// // // // // // // // //     const saved = new Application({ jobId, seekerEmail, status: "Saved" });
// // // // // // // // //     await saved.save();

// // // // // // // // //     res.json(saved);
// // // // // // // // //   } catch (err) {
// // // // // // // // //     console.error("❌ Save error:", err);
// // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // ✅ Get all seeker’s applications (applied + saved)
// // // // // // // // // router.get("/seeker/:email", async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     const apps = await Application.find({ seekerEmail: req.params.email })
// // // // // // // // //       .populate("jobId");
// // // // // // // // //     res.json(apps);
// // // // // // // // //   } catch (err) {
// // // // // // // // //     console.error("❌ Seeker fetch error:", err);
// // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // ✅ Get applications for employer (by employer email)
// // // // // // // // // router.get("/employer/:email", async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     const email = req.params.email;
// // // // // // // // //     const jobs = await Job.find({
// // // // // // // // //       postedBy: new RegExp(`^${email}$`, "i")  // case-insensitive match
// // // // // // // // //     });
// // // // // // // // //     res.json(jobs);
// // // // // // // // //   } catch (err) {
// // // // // // // // //     console.error("❌ Error fetching employer jobs:", err);
// // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // // ✅ Update application status (Accept / Reject)
// // // // // // // // // router.put("/:id", async (req, res) => {
// // // // // // // // //   try {
// // // // // // // // //     const { status } = req.body;
// // // // // // // // //     const updated = await Application.findByIdAndUpdate(
// // // // // // // // //       req.params.id,
// // // // // // // // //       { status },
// // // // // // // // //       { new: true }
// // // // // // // // //     );
// // // // // // // // //     res.json(updated);
// // // // // // // // //   } catch (err) {
// // // // // // // // //     console.error("❌ Update status error:", err);
// // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // //   }
// // // // // // // // // });

// // // // // // // // // module.exports = router;







// // // // // // // // // // // server/routes/applications.js
// // // // // // // // // // const express = require("express");
// // // // // // // // // // const router = express.Router();
// // // // // // // // // // const Application = require("../models/Application");
// // // // // // // // // // const Job = require("../models/Job");

// // // // // // // // // // // Apply for a job
// // // // // // // // // // router.post("/apply", async (req, res) => {
// // // // // // // // // //   try {
// // // // // // // // // //     const { jobId, seekerEmail } = req.body;
// // // // // // // // // //     if (!jobId || !seekerEmail) {
// // // // // // // // // //       return res.status(400).json({ message: "JobId and seekerEmail required" });
// // // // // // // // // //     }

// // // // // // // // // //     const existing = await Application.findOne({ jobId, seekerEmail, status: { $ne: "Saved" } });
// // // // // // // // // //     if (existing) return res.status(400).json({ message: "Already applied" });

// // // // // // // // // //     const app = new Application({ jobId, seekerEmail, status: "Pending" });
// // // // // // // // // //     await app.save();

// // // // // // // // // //     res.json(app);
// // // // // // // // // //   } catch (err) {
// // // // // // // // // //     console.error("❌ Apply error:", err);
// // // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // // //   }
// // // // // // // // // // });

// // // // // // // // // // // Save a job
// // // // // // // // // // router.post("/save", async (req, res) => {
// // // // // // // // // //   try {
// // // // // // // // // //     const { jobId, seekerEmail } = req.body;
// // // // // // // // // //     if (!jobId || !seekerEmail) {
// // // // // // // // // //       return res.status(400).json({ message: "JobId and seekerEmail required" });
// // // // // // // // // //     }

// // // // // // // // // //     const existing = await Application.findOne({ jobId, seekerEmail, status: "Saved" });
// // // // // // // // // //     if (existing) return res.status(400).json({ message: "Already saved" });

// // // // // // // // // //     const saved = new Application({ jobId, seekerEmail, status: "Saved" });
// // // // // // // // // //     await saved.save();

// // // // // // // // // //     res.json(saved);
// // // // // // // // // //   } catch (err) {
// // // // // // // // // //     console.error("❌ Save error:", err);
// // // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // // //   }
// // // // // // // // // // });

// // // // // // // // // // // Get seeker’s applications
// // // // // // // // // // router.get("/seeker/:email", async (req, res) => {
// // // // // // // // // //   try {
// // // // // // // // // //     const apps = await Application.find({ seekerEmail: req.params.email })
// // // // // // // // // //       .populate("jobId");
// // // // // // // // // //     res.json(apps);
// // // // // // // // // //   } catch (err) {
// // // // // // // // // //     console.error("❌ Seeker fetch error:", err);
// // // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // // //   }
// // // // // // // // // // });

// // // // // // // // // // // Get employer’s applications
// // // // // // // // // // router.get("/employer/:email", async (req, res) => {
// // // // // // // // // //   try {
// // // // // // // // // //     const jobs = await Job.find({ postedBy: new RegExp(`^${req.params.email}$`, "i") });
// // // // // // // // // //     const jobIds = jobs.map((j) => j._id);

// // // // // // // // // //     const apps = await Application.find({ jobId: { $in: jobIds } })
// // // // // // // // // //       .populate("jobId");
// // // // // // // // // //     res.json(apps);
// // // // // // // // // //   } catch (err) {
// // // // // // // // // //     console.error("❌ Employer fetch error:", err);
// // // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // // //   }
// // // // // // // // // // });

// // // // // // // // // // // Update application status
// // // // // // // // // // router.put("/:id", async (req, res) => {
// // // // // // // // // //   try {
// // // // // // // // // //     const { status } = req.body;
// // // // // // // // // //     const updated = await Application.findByIdAndUpdate(
// // // // // // // // // //       req.params.id,
// // // // // // // // // //       { status },
// // // // // // // // // //       { new: true }
// // // // // // // // // //     );
// // // // // // // // // //     res.json(updated);
// // // // // // // // // //   } catch (err) {
// // // // // // // // // //     console.error("❌ Update status error:", err);
// // // // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // // // //   }
// // // // // // // // // // });

// // // // // // // // // // module.exports = router;












// // // // // // // // const express = require("express");
// // // // // // // // const router = express.Router();
// // // // // // // // const Application = require("../models/Application");
// // // // // // // // const Job = require("../models/Job");

// // // // // // // // // ✅ Seeker applies for a job
// // // // // // // // router.post("/", async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const { jobId, seekerEmail } = req.body;

// // // // // // // //     if (!jobId || !seekerEmail) {
// // // // // // // //       return res.status(400).json({ message: "jobId and seekerEmail required" });
// // // // // // // //     }

// // // // // // // //     const job = await Job.findById(jobId);
// // // // // // // //     if (!job) {
// // // // // // // //       return res.status(404).json({ message: "Job not found" });
// // // // // // // //     }

// // // // // // // //     const application = new Application({
// // // // // // // //       jobId: job._id,
// // // // // // // //       jobTitle: job.title,
// // // // // // // //       seekerEmail,
// // // // // // // //       employerEmail: job.postedBy, // ✅ add employer email
// // // // // // // //       status: "Pending",
// // // // // // // //     });

// // // // // // // //     await application.save();
// // // // // // // //     res.json(application);
// // // // // // // //   } catch (err) {
// // // // // // // //     console.error("❌ Error saving application:", err);
// // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // //   }
// // // // // // // // });

// // // // // // // // // ✅ Employer fetches applications for their jobs
// // // // // // // // router.get("/employer/:email", async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const apps = await Application.find({ employerEmail: req.params.email })
// // // // // // // //       .populate("jobId");
// // // // // // // //     res.json(apps);
// // // // // // // //   } catch (err) {
// // // // // // // //     console.error("❌ Error fetching employer applications:", err);
// // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // //   }
// // // // // // // // });

// // // // // // // // // ✅ Seeker fetches their applications
// // // // // // // // router.get("/seeker/:email", async (req, res) => {
// // // // // // // //   try {
// // // // // // // //     const apps = await Application.find({ seekerEmail: req.params.email })
// // // // // // // //       .populate("jobId");
// // // // // // // //     res.json(apps);
// // // // // // // //   } catch (err) {
// // // // // // // //     console.error("❌ Error fetching seeker applications:", err);
// // // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // // //   }
// // // // // // // // });

// // // // // // // // module.exports = router;




// // // // // // // const express = require("express");
// // // // // // // const router = express.Router();
// // // // // // // const Application = require("../models/Application");
// // // // // // // const Job = require("../models/Job");

// // // // // // // // ✅ Create new application
// // // // // // // router.post("/", async (req, res) => {
// // // // // // //   try {
// // // // // // //     const { jobId, seekerEmail, status } = req.body;

// // // // // // //     const job = await Job.findById(jobId);
// // // // // // //     if (!job) return res.status(404).json({ message: "Job not found" });

// // // // // // //     const newApp = new Application({
// // // // // // //       jobId,
// // // // // // //       seekerEmail,
// // // // // // //       status: status || "Applied",
// // // // // // //       employerEmail: job.postedBy,  // ✅ this links it to employer
// // // // // // //     });

// // // // // // //     await newApp.save();
// // // // // // //     res.status(201).json(newApp);
// // // // // // //   } catch (err) {
// // // // // // //     res.status(500).json({ message: err.message });
// // // // // // //   }
// // // // // // // });

// // // // // // // // ✅ Get all applications for employer (with job details)
// // // // // // // router.get("/employer/:email", async (req, res) => {
// // // // // // //   try {
// // // // // // //     const { email } = req.params;

// // // // // // //     const apps = await Application.find({ employerEmail: email })
// // // // // // //       .populate("jobId", "title companyName location jobType"); 
// // // // // // //       // 👆 pulls in job title, company name, etc.

// // // // // // //     res.json(apps);
// // // // // // //   } catch (err) {
// // // // // // //     res.status(500).json({ message: err.message });
// // // // // // //   }
// // // // // // // });

// // // // // // // // ✅ (Optional) Get all applications by seeker
// // // // // // // router.get("/seeker/:email", async (req, res) => {
// // // // // // //   try {
// // // // // // //     const { email } = req.params;

// // // // // // //     const apps = await Application.find({ seekerEmail: email })
// // // // // // //       .populate("jobId", "title companyName location jobType");

// // // // // // //     res.json(apps);
// // // // // // //   } catch (err) {
// // // // // // //     res.status(500).json({ message: err.message });
// // // // // // //   }
// // // // // // // });

// // // // // // // module.exports = router;







// // // // // // const express = require("express");
// // // // // // const router = express.Router();
// // // // // // const Application = require("../models/Application");
// // // // // // const Job = require("../models/Job");

// // // // // // // ✅ Create new application
// // // // // // router.post("/", async (req, res) => {
// // // // // //   try {
// // // // // //     const { jobId, seekerEmail, status } = req.body;

// // // // // //     const job = await Job.findById(jobId);
// // // // // //     if (!job) return res.status(404).json({ message: "Job not found" });

// // // // // //     const newApp = new Application({
// // // // // //       jobId,
// // // // // //       seekerEmail,
// // // // // //       status: status || "Applied",
// // // // // //       employerEmail: job.postedBy, // ✅ link to employer
// // // // // //     });

// // // // // //     await newApp.save();
// // // // // //     res.status(201).json(newApp);
// // // // // //   } catch (err) {
// // // // // //     res.status(500).json({ message: err.message });
// // // // // //   }
// // // // // // });

// // // // // // // ✅ Get all applications for employer (with job details)
// // // // // // router.get("/employer/:email", async (req, res) => {
// // // // // //   try {
// // // // // //     const { email } = req.params;

// // // // // //     const apps = await Application.find({ employerEmail: email })
// // // // // //       .populate("jobId", "title companyName location jobType");

// // // // // //     res.json(apps);
// // // // // //   } catch (err) {
// // // // // //     res.status(500).json({ message: err.message });
// // // // // //   }
// // // // // // });

// // // // // // // ✅ (Optional) Get all applications by seeker
// // // // // // router.get("/seeker/:email", async (req, res) => {
// // // // // //   try {
// // // // // //     const { email } = req.params;

// // // // // //     const apps = await Application.find({ seekerEmail: email })
// // // // // //       .populate("jobId", "title companyName location jobType");

// // // // // //     res.json(apps);
// // // // // //   } catch (err) {
// // // // // //     res.status(500).json({ message: err.message });
// // // // // //   }
// // // // // // });

// // // // // // // ✅ Update application status
// // // // // // // ✅ Update application status
// // // // // // router.put("/:id/status", async (req, res) => {
// // // // // //   try {
// // // // // //     const { id } = req.params;
// // // // // //     const { status } = req.body;

// // // // // //     const updatedApp = await Application.findByIdAndUpdate(
// // // // // //       id,
// // // // // //       { status },
// // // // // //       { new: true } // return updated doc
// // // // // //     );

// // // // // //     if (!updatedApp) return res.status(404).json({ message: "Application not found" });

// // // // // //     res.json(updatedApp);
// // // // // //   } catch (err) {
// // // // // //     res.status(500).json({ message: err.message });
// // // // // //   }
// // // // // // });










// // // // // const express = require("express");
// // // // // const router = express.Router();
// // // // // const Application = require("../models/Application");
// // // // // const Job = require("../models/Job");

// // // // // // ✅ Create new application
// // // // // router.post("/", async (req, res) => {
// // // // //   try {
// // // // //     const { jobId, seekerEmail, status } = req.body;

// // // // //     const job = await Job.findById(jobId);
// // // // //     if (!job) return res.status(404).json({ message: "Job not found" });

// // // // //     const newApp = new Application({
// // // // //       jobId,
// // // // //       seekerEmail,
// // // // //       status: status || "Applied",
// // // // //       employerEmail: job.postedBy, // ✅ this links it to employer
// // // // //     });

// // // // //     await newApp.save();
// // // // //     res.status(201).json(newApp);
// // // // //   } catch (err) {
// // // // //     res.status(500).json({ message: err.message });
// // // // //   }
// // // // // });

// // // // // // ✅ Get all applications for employer
// // // // // router.get("/employer/:email", async (req, res) => {
// // // // //   try {
// // // // //     const { email } = req.params;

// // // // //     const apps = await Application.find({ employerEmail: email })
// // // // //       .populate("jobId", "title companyName location jobType");

// // // // //     res.json(apps);
// // // // //   } catch (err) {
// // // // //     res.status(500).json({ message: err.message });
// // // // //   }
// // // // // });

// // // // // // ✅ Get all applications by seeker
// // // // // router.get("/seeker/:email", async (req, res) => {
// // // // //   try {
// // // // //     const { email } = req.params;

// // // // //     const apps = await Application.find({ seekerEmail: email })
// // // // //       .populate("jobId", "title companyName location jobType");

// // // // //     res.json(apps);
// // // // //   } catch (err) {
// // // // //     res.status(500).json({ message: err.message });
// // // // //   }
// // // // // });

// // // // // // ✅ Update application status (fix for your issue)
// // // // // router.put("/:id/status", async (req, res) => {
// // // // //   try {
// // // // //     const { id } = req.params;
// // // // //     const { status } = req.body;

// // // // //     const app = await Application.findByIdAndUpdate(
// // // // //       id,
// // // // //       { status },
// // // // //       { new: true }
// // // // //     );

// // // // //     if (!app) return res.status(404).json({ message: "Application not found" });

// // // // //     res.json(app);
// // // // //   } catch (err) {
// // // // //     res.status(500).json({ message: err.message });
// // // // //   }
// // // // // });

// // // // // module.exports = router;




// // // // const express = require("express");
// // // // const router = express.Router();
// // // // const Application = require("../models/Application");

// // // // // ✅ Apply for a job
// // // // router.post("/apply", async (req, res) => {
// // // //   try {
// // // //     const { jobId, seekerEmail } = req.body;

// // // //     if (!jobId || !seekerEmail) {
// // // //       return res.status(400).json({ message: "Job ID and seeker email required" });
// // // //     }

// // // //     // Prevent duplicate applications
// // // //     const existing = await Application.findOne({ jobId, seekerEmail, status: "Applied" });
// // // //     if (existing) {
// // // //       return res.status(400).json({ message: "Already applied to this job" });
// // // //     }

// // // //     const newApplication = new Application({
// // // //       jobId,
// // // //       seekerEmail,
// // // //       status: "Applied",
// // // //     });

// // // //     const savedApp = await newApplication.save();
// // // //     res.status(201).json(savedApp);
// // // //   } catch (err) {
// // // //     console.error("❌ Error applying job:", err);
// // // //     res.status(500).json({ message: "Server error" });
// // // //   }
// // // // });

// // // // // ✅ Save job
// // // // router.post("/save", async (req, res) => {
// // // //   try {
// // // //     const { jobId, seekerEmail } = req.body;

// // // //     if (!jobId || !seekerEmail) {
// // // //       return res.status(400).json({ message: "Job ID and seeker email required" });
// // // //     }

// // // //     const existing = await Application.findOne({ jobId, seekerEmail, status: "Saved" });
// // // //     if (existing) {
// // // //       return res.status(400).json({ message: "Job already saved" });
// // // //     }

// // // //     const newApplication = new Application({
// // // //       jobId,
// // // //       seekerEmail,
// // // //       status: "Saved",
// // // //     });

// // // //     const savedApp = await newApplication.save();
// // // //     res.status(201).json(savedApp);
// // // //   } catch (err) {
// // // //     console.error("❌ Error saving job:", err);
// // // //     res.status(500).json({ message: "Server error" });
// // // //   }
// // // // });

// // // // // ✅ Get applications for a seeker
// // // // router.get("/seeker/:email", async (req, res) => {
// // // //   try {
// // // //     const seekerEmail = req.params.email;
// // // //     const applications = await Application.find({ seekerEmail }).populate("jobId");
// // // //     res.json(applications);
// // // //   } catch (err) {
// // // //     console.error("❌ Error fetching applications:", err);
// // // //     res.status(500).json({ message: "Server error" });
// // // //   }
// // // // });

// // // // module.exports = router;








// // // const express = require("express");
// // // const router = express.Router();
// // // const Application = require("../models/Application");
// // // const Job = require("../models/Job");

// // // // ✅ route: apply for job
// // // router.post("/", async (req, res) => {
// // //   try {
// // //     const { jobId, seekerEmail, employerEmail } = req.body;
// // //     const newApplication = new Application({
// // //       jobId,
// // //       seekerEmail,
// // //       employerEmail,
// // //       status: "Pending",
// // //     });
// // //     await newApplication.save();
// // //     res.json(newApplication);
// // //   } catch (err) {
// // //     console.error("Error applying:", err);
// // //     res.status(500).json({ message: "Server error" });
// // //   }
// // // });

// // // // ✅ route: seeker’s applications
// // // router.get("/seeker/:email", async (req, res) => {
// // //   try {
// // //     const { email } = req.params;
// // //     const applications = await Application.find({ seekerEmail: email }).populate("jobId");
// // //     res.json(applications);
// // //   } catch (err) {
// // //     res.status(500).json({ message: "Server error" });
// // //   }
// // // });

// // // // ✅ route: employer’s applications
// // // router.get("/employer/:email", async (req, res) => {
// // //   try {
// // //     const { email } = req.params;
// // //     const applications = await Application.find({ employerEmail: email }).populate("jobId");
// // //     res.json(applications);
// // //   } catch (err) {
// // //     console.error("Error fetching employer applications:", err);
// // //     res.status(500).json({ message: "Server error" });
// // //   }
// // // });

// // // module.exports = router;



// // const express = require("express");
// // const router = express.Router();
// // const Application = require("../models/Application");
// // const Job = require("../models/Job");

// // // ✅ Apply for job
// // router.post("/", async (req, res) => {
// //   try {
// //     const { jobId, seekerEmail, employerEmail } = req.body;
// //     const newApplication = new Application({
// //       jobId,
// //       seekerEmail,
// //       employerEmail,
// //       status: "Pending",
// //     });
// //     await newApplication.save();
// //     res.json(newApplication);
// //   } catch (err) {
// //     console.error("Error applying:", err);
// //     res.status(500).json({ message: "Server error" });
// //   }
// // });

// // // ✅ Seeker’s applications
// // router.get("/seeker/:email", async (req, res) => {
// //   try {
// //     const { email } = req.params;
// //     const applications = await Application.find({ seekerEmail: email }).populate("jobId");
// //     res.json(applications);
// //   } catch (err) {
// //     res.status(500).json({ message: "Server error" });
// //   }
// // });

// // // ✅ Employer’s applications
// // router.get("/employer/:email", async (req, res) => {
// //   try {
// //     const { email } = req.params;
// //     const applications = await Application.find({ employerEmail: email }).populate("jobId");
// //     res.json(applications);
// //   } catch (err) {
// //     console.error("Error fetching employer applications:", err);
// //     res.status(500).json({ message: "Server error" });
// //   }
// // });

// // // ✅ Update application status (Employer action)
// // router.put("/:id/status", async (req, res) => {
// //   try {
// //     const updatedApp = await Application.findByIdAndUpdate(
// //       req.params.id,
// //       { status: req.body.status },
// //       { new: true }
// //     );
// //     if (!updatedApp) {
// //       return res.status(404).json({ message: "Application not found" });
// //     }
// //     res.json(updatedApp);
// //   } catch (err) {
// //     console.error("❌ Error updating status:", err);
// //     res.status(500).json({ message: "Server error" });
// //   }
// // });
// // module.exports = router;



// // routes/applications.js
// const express = require("express");
// const router = express.Router();
// const Application = require("../models/Application");

// // ✅ Apply or Save a job
// router.post("/", async (req, res) => {
//   try {
//     const { jobId, seekerEmail, employerEmail, status } = req.body;

//     if (!jobId || !seekerEmail || !employerEmail || !status) {
//       return res.status(400).json({ message: "Missing required fields" });
//     }

//     // Check if already exists
//     const existing = await Application.findOne({ jobId, seekerEmail });
//     if (existing) {
//       existing.status = status; // update status
//       await existing.save();
//       return res.json(existing);
//     }

//     // Create new
//     const newApp = new Application({ jobId, seekerEmail, employerEmail, status });
//     await newApp.save();
//     res.json(newApp);
//   } catch (err) {
//     console.error("Error creating application:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// // ✅ Get all applications for a seeker
// router.get("/seeker/:email", async (req, res) => {
//   try {
//     const { email } = req.params;
//     const apps = await Application.find({ seekerEmail: email }).populate("jobId");
//     res.json(apps);
//   } catch (err) {
//     console.error("Error fetching seeker apps:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// // ✅ Get all applications for an employer
// router.get("/employer/:email", async (req, res) => {
//   try {
//     const { email } = req.params;
//     const apps = await Application.find({ employerEmail: email }).populate("jobId");
//     res.json(apps);
//   } catch (err) {
//     console.error("Error fetching employer apps:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// // ✅ Update status (e.g., shortlist, reject)
// router.put("/:id/status", async (req, res) => {
//   try {
//     const { status } = req.body;
//     const app = await Application.findByIdAndUpdate(
//       req.params.id,
//       { status },
//       { new: true }
//     );
//     res.json(app);
//   } catch (err) {
//     console.error("Error updating status:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// module.exports = router;




// routes/applications.js
const express = require("express");
const router = express.Router();
const Application = require("../models/Application");

// POST /api/applications/seeker -> create application (Apply or Save)
router.post("/seeker", async (req, res) => {
  try {
    const { jobId, seekerEmail, employerEmail, status } = req.body;
    if (!jobId || !seekerEmail || !employerEmail || !status) {
      return res.status(400).json({ message: "Missing fields" });
    }

    // Optional: de-dupe Saved/Applied combos per job+seeker
    const existing =
      status === "Saved"
        ? await Application.findOne({ jobId, seekerEmail, status: "Saved" })
        : await Application.findOne({ jobId, seekerEmail, status: { $ne: "Saved" } });

    if (existing) return res.json(existing);

    const app = new Application({ jobId, seekerEmail, employerEmail, status: status || "Pending" });
    await app.save();
    res.json(app);
  } catch (err) {
    console.error("POST /applications/seeker error:", err);
    res.status(400).json({ message: err.message || "Failed to create application" });
  }
});

// GET /api/applications/seeker/:email -> seeker apps (applied + saved)
router.get("/seeker/:email", async (req, res) => {
  const apps = await Application.find({ seekerEmail: req.params.email })
    .populate("jobId")
    .sort({ createdAt: -1 });
  res.json(apps);
});

// GET /api/applications/employer/:email -> employer apps
router.get("/employer/:email", async (req, res) => {
  const apps = await Application.find({ employerEmail: req.params.email })
    .populate("jobId")
    .sort({ createdAt: -1 });
  res.json(apps);
});

// PUT /api/applications/:id/status -> update status
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Application not found" });
    res.json(updated);
  } catch (err) {
    console.error("PUT /applications/:id/status error:", err);
    res.status(400).json({ message: err.message || "Failed to update status" });
  }
});

module.exports = router;
