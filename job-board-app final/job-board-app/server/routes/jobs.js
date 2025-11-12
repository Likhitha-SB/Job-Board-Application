// // // // // // const express = require("express");
// // // // // // const router = express.Router();
// // // // // // const Job = require("../models/Job");

// // // // // // // ✅ Post new job
// // // // // // router.post("/", async (req, res) => {
// // // // // //   try {
// // // // // //     const newJob = new Job({
// // // // // //       title: req.body.title,
// // // // // //       description: req.body.description,
// // // // // //       location: req.body.location,
// // // // // //       salary: req.body.salary,
// // // // // //       jobType: req.body.jobType,
// // // // // //       workMode: req.body.workMode,
// // // // // //       companyName: req.body.companyName,
// // // // // //       companyAbout: req.body.companyAbout,
// // // // // //       companyWebsite: req.body.companyWebsite,
// // // // // //       requirements: req.body.requirements,
// // // // // //       deadline: req.body.deadline,
// // // // // //       postedBy: req.body.postedBy,  // ✅ save employer email
// // // // // //     });

// // // // // //     await newJob.save();
// // // // // //     res.status(201).json(newJob);
// // // // // //   } catch (err) {
// // // // // //     res.status(500).json({ error: err.message });
// // // // // //   }
// // // // // // });


// // // // // // // ✅ Get all jobs (for seekers)
// // // // // // router.get("/", async (req, res) => {
// // // // // //   try {
// // // // // //     const { search, location, jobType, workMode, status } = req.query;
// // // // // //     let filter = {};

// // // // // //     if (search) filter.title = { $regex: search, $options: "i" };
// // // // // //     if (location) filter.location = { $regex: location, $options: "i" };
// // // // // //     if (jobType) filter.jobType = jobType;
// // // // // //     if (workMode) filter.workMode = workMode;
// // // // // //     if (status) filter.status = status;

// // // // // //     const jobs = await Job.find(filter).sort({ createdAt: -1 });
// // // // // //     res.json(jobs);
// // // // // //   } catch (err) {
// // // // // //     res.status(500).json({ error: err.message });
// // // // // //   }
// // // // // // });

// // // // // // // ✅ Get jobs posted by a specific employer (using email)
// // // // // // router.get("/employer/:employerEmail", async (req, res) => {
// // // // // //   try {
// // // // // //     const jobs = await Job.find({ postedBy: req.params.employerEmail }).sort({
// // // // // //       createdAt: -1,
// // // // // //     });
// // // // // //     res.json(jobs);
// // // // // //   } catch (err) {
// // // // // //     res.status(500).json({ error: err.message });
// // // // // //   }
// // // // // // });

// // // // // // // ✅ Update a job
// // // // // // router.put("/:id", async (req, res) => {
// // // // // //   try {
// // // // // //     const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, {
// // // // // //       new: true,
// // // // // //     });
// // // // // //     if (!updatedJob) return res.status(404).json({ error: "Job not found" });
// // // // // //     res.json(updatedJob);
// // // // // //   } catch (err) {
// // // // // //     res.status(400).json({ error: err.message });
// // // // // //   }
// // // // // // });

// // // // // // // ✅ Update job status (Open/Closed)
// // // // // // router.patch("/:id/status", async (req, res) => {
// // // // // //   try {
// // // // // //     const { status } = req.body;
// // // // // //     const job = await Job.findByIdAndUpdate(
// // // // // //       req.params.id,
// // // // // //       { status },
// // // // // //       { new: true }
// // // // // //     );
// // // // // //     if (!job) return res.status(404).json({ error: "Job not found" });
// // // // // //     res.json(job);
// // // // // //   } catch (err) {
// // // // // //     res.status(400).json({ error: err.message });
// // // // // //   }
// // // // // // });

// // // // // // // ✅ Delete a job
// // // // // // router.delete("/:id", async (req, res) => {
// // // // // //   try {
// // // // // //     const deletedJob = await Job.findByIdAndDelete(req.params.id);
// // // // // //     if (!deletedJob) return res.status(404).json({ error: "Job not found" });
// // // // // //     res.json({ message: "Job deleted successfully" });
// // // // // //   } catch (err) {
// // // // // //     res.status(500).json({ error: err.message });
// // // // // //   }
// // // // // // });

// // // // // // module.exports = router;












// // // // // const express = require("express");
// // // // // const Job = require("../models/Job");
// // // // // const User = require("../models/User");
// // // // // const Application = require("../models/Application");

// // // // // const router = express.Router();

// // // // // // Apply for a job (Seeker)
// // // // // router.post("/apply", async (req, res) => {
// // // // //   try {
// // // // //     const { jobId, userId } = req.body;

// // // // //     // Find job + user
// // // // //     const job = await Job.findById(jobId);
// // // // //     const user = await User.findById(userId);

// // // // //     if (!job || !user) {
// // // // //       return res.status(404).json({ message: "Job or User not found" });
// // // // //     }

// // // // //     // Check if already applied
// // // // //     const existingApp = await Application.findOne({ job: jobId, user: userId });
// // // // //     if (existingApp) {
// // // // //       return res.status(400).json({ message: "Already applied for this job" });
// // // // //     }

// // // // //     // Save application with job + user details
// // // // //     const application = new Application({
// // // // //       job: job._id,
// // // // //       user: user._id,
// // // // //       jobTitle: job.title,
// // // // //       company: job.company,
// // // // //       description: job.description,
// // // // //       location: job.location,
// // // // //       salary: job.salary,
// // // // //       website: job.website,
// // // // //       userName: user.name,
// // // // //       userEmail: user.email,
// // // // //     });

// // // // //     const savedApp = await application.save();
// // // // //     res.status(201).json(savedApp);
// // // // //   } catch (error) {
// // // // //     console.error("❌ Error applying for job:", error);
// // // // //     res.status(500).json({ message: "Something went wrong" });
// // // // //   }
// // // // // });












// // // // const express = require("express");
// // // // const Job = require("../models/Job");

// // // // const router = express.Router();

// // // // // ✅ Get all jobs
// // // // // Get jobs posted by employer
// // // // router.get("/employer/:email", async (req, res) => {
// // // //   try {
// // // //     const jobs = await Job.find({ postedBy: req.params.email });
// // // //     res.json(jobs);
// // // //   } catch (err) {
// // // //     res.status(500).json({ error: "Server error" });
// // // //   }
// // // // });


// // // // // ✅ Post new job
// // // // // Post a job
// // // // router.post("/", async (req, res) => {
// // // //   try {
// // // //     const job = new Job(req.body); // req.body includes postedBy from frontend
// // // //     await job.save();
// // // //     res.json(job);
// // // //   } catch (err) {
// // // //     res.status(500).json({ error: "Error saving job" });
// // // //   }
// // // // });












// // // // const express = require("express");
// // // // const Job = require("../models/Job");

// // // // const router = express.Router();

// // // // // ✅ Post a job
// // // // router.post("/", async (req, res) => {
// // // //   try {
// // // //     console.log("📩 Incoming Job Data:", req.body); // 👈 add this

// // // //     console.log("📩 Incoming job data:", req.body); // 👈 check here

// // // //     const { title, companyName, companyWebsite, location, salary, jobType, description, requirements, deadline, postedBy } = req.body;

// // // //     if (!postedBy) {
// // // //       return res.status(400).json({ message: "postedBy (employer email) is required" });
// // // //     }

// // // //    const newJob = new Job({
// // // //   title,
// // // //   companyName,
// // // //   companyWebsite,
// // // //   location,
// // // //   salary,
// // // //   jobType,
// // // //   description,
// // // //   requirements,
// // // //   deadline,
// // // //   postedBy,   // employer email (comes from frontend)
// // // // });


// // // //     const savedJob = await newJob.save();
// // // //     res.status(201).json(savedJob);
// // // //   } catch (err) {
// // // //     console.error("❌ Error posting job:", err);
// // // //     res.status(500).json({ message: "Server error" });
// // // //   }
// // // // });

// // // // // ✅ Get all jobs
// // // // router.get("/", async (req, res) => {
// // // //   try {
// // // //     const jobs = await Job.find();
// // // //     res.json(jobs);
// // // //   } catch (err) {
// // // //     console.error("❌ Error fetching jobs:", err);
// // // //     res.status(500).json({ message: "Server error" });
// // // //   }
// // // // });

// // // // // ✅ Get jobs posted by a specific employer
// // // // router.get("/employer/:email", async (req, res) => {
// // // //   try {
// // // //     const email = req.params.email;
// // // //     const jobs = await Job.find({
// // // //       postedBy: { $regex: new RegExp("^" + email + "$", "i") }, // ignore case
// // // //     });
// // // //     res.json(jobs);
// // // //   } catch (err) {
// // // //     console.error("❌ Error fetching employer jobs:", err);
// // // //     res.status(500).json({ message: "Server error" });
// // // //   }
// // // // });

// // // // module.exports = router;









// // // const express = require("express");
// // // const Job = require("../models/Job");

// // // const router = express.Router();

// // // // ✅ Post a job
// // // router.post("/", async (req, res) => {
// // //   try {
// // //     console.log("📩 Incoming job data:", req.body);

// // //     const {
// // //       title,
// // //       companyName,
// // //       companyWebsite,
// // //       location,
// // //       salary,
// // //       jobType,
// // //       description,
// // //       requirements,
// // //       deadline,
// // //       postedBy,
// // //     } = req.body;

// // //     if (!postedBy) {
// // //       return res
// // //         .status(400)
// // //         .json({ message: "postedBy (employer email) is required" });
// // //     }

// // //     const newJob = new Job({
// // //       title,
// // //       companyName,
// // //       companyWebsite,
// // //       location,
// // //       salary,
// // //       jobType,
// // //       description,
// // //       // ✅ Always store requirements as an array
// // //       requirements: Array.isArray(requirements)
// // //         ? requirements
// // //         : requirements
// // //         ? [requirements]
// // //         : [],
// // //       deadline,
// // //       postedBy, // employer email (comes from frontend)
// // //     });

// // //     const savedJob = await newJob.save();
// // //     res.status(201).json(savedJob);
// // //   } catch (err) {
// // //     console.error("❌ Error posting job:", err);
// // //     res.status(500).json({ message: "Server error" });
// // //   }
// // // });

// // // // ✅ Get all jobs
// // // router.get("/", async (req, res) => {
// // //   try {
// // //     const jobs = await Job.find();
// // //     res.json(jobs);
// // //   } catch (err) {
// // //     console.error("❌ Error fetching jobs:", err);
// // //     res.status(500).json({ message: "Server error" });
// // //   }
// // // });

// // // // ✅ Get jobs posted by a specific employer
// // // router.get("/employer/:email", async (req, res) => {
// // //   try {
// // //     const email = req.params.email;
// // //     const jobs = await Job.find({
// // //       postedBy: { $regex: new RegExp("^" + email + "$", "i") }, // ignore case
// // //     });
// // //     res.json(jobs);
// // //   } catch (err) {
// // //     console.error("❌ Error fetching employer jobs:", err);
// // //     res.status(500).json({ message: "Server error" });
// // //   }
// // // });

// // // module.exports = router;








// // // routes/jobs.js
// // const express = require("express");
// // const router = express.Router();
// // const Job = require("../models/Job");

// // // POST /api/jobs  -> create job
// // router.post("/", async (req, res) => {
// //   try {
// //     const job = new Job(req.body);
// //     await job.save();
// //     res.json(job);
// //   } catch (err) {
// //     console.error("POST /jobs error:", err);
// //     res.status(400).json({ message: err.message || "Failed to create job" });
// //   }
// // });

// // // GET /api/jobs -> all jobs (for seekers)
// // router.get("/", async (_req, res) => {
// //   const jobs = await Job.find().sort({ createdAt: -1 });
// //   res.json(jobs);
// // });

// // // GET /api/jobs/employer/:email -> employer's jobs
// // router.get("/employer/:email", async (req, res) => {
// //   const jobs = await Job.find({ postedBy: req.params.email }).sort({ createdAt: -1 });
// //   res.json(jobs);
// // });

// // // PUT /api/jobs/:id -> update job
// // router.put("/:id", async (req, res) => {
// //   try {
// //     const updated = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
// //     if (!updated) return res.status(404).json({ message: "Job not found" });
// //     res.json(updated);
// //   } catch (err) {
// //     console.error("PUT /jobs/:id error:", err);
// //     res.status(400).json({ message: err.message || "Failed to update job" });
// //   }
// // });

// // // DELETE /api/jobs/:id -> delete job
// // router.delete("/:id", async (req, res) => {
// //   try {
// //     const deleted = await Job.findByIdAndDelete(req.params.id);
// //     if (!deleted) return res.status(404).json({ message: "Job not found" });
// //     res.json({ ok: true });
// //   } catch (err) {
// //     console.error("DELETE /jobs/:id error:", err);
// //     res.status(400).json({ message: err.message || "Failed to delete job" });
// //   }
// // });

// // module.exports = router;













// // routes/jobs.js
// const express = require("express");
// const router = express.Router();
// const Job = require("../models/Job");

// // POST /api/jobs  -> create job
// router.post("/", async (req, res) => {
//   try {
//     const job = new Job(req.body);
//     await job.save();
//     res.json(job);
//   } catch (err) {
//     console.error("POST /jobs error:", err);
//     res.status(400).json({ message: err.message || "Failed to create job" });
//   }
// });

// // GET /api/jobs -> all jobs (for seekers)
// router.get("/", async (_req, res) => {
//   const jobs = await Job.find().sort({ createdAt: -1 });
//   res.json(jobs);
// });

// // GET /api/jobs/employer/:email -> employer's jobs
// router.get("/employer/:email", async (req, res) => {
//   const jobs = await Job.find({ postedBy: req.params.email }).sort({ createdAt: -1 });
//   res.json(jobs);
// });

// // PUT /api/jobs/:id -> update job
// router.put("/:id", async (req, res) => {
//   try {
//     const updated = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     if (!updated) return res.status(404).json({ message: "Job not found" });
//     res.json(updated);
//   } catch (err) {
//     console.error("PUT /jobs/:id error:", err);
//     res.status(400).json({ message: err.message || "Failed to update job" });
//   }
// });

// // DELETE /api/jobs/:id -> delete job
// router.delete("/:id", async (req, res) => {
//   try {
//     const deleted = await Job.findByIdAndDelete(req.params.id);
//     if (!deleted) return res.status(404).json({ message: "Job not found" });
//     res.json({ ok: true });
//   } catch (err) {
//     console.error("DELETE /jobs/:id error:", err);
//     res.status(400).json({ message: err.message || "Failed to delete job" });
//   }
// });

// module.exports = router;


// routes/jobs.js
const express = require("express");
const router = express.Router();
const Job = require("../models/Job");

// POST /api/jobs  -> create job
router.post("/", async (req, res) => {
  try {
    const job = new Job(req.body);
    await job.save();
    res.json(job);
  } catch (err) {
    console.error("POST /jobs error:", err);
    res.status(400).json({ message: err.message || "Failed to create job" });
  }
});

// GET /api/jobs -> all jobs (for seekers)
router.get("/", async (_req, res) => {
  const jobs = await Job.find().sort({ createdAt: -1 });
  res.json(jobs);
});

// GET /api/jobs/employer/:email -> employer's jobs
router.get("/employer/:email", async (req, res) => {
  const jobs = await Job.find({ postedBy: req.params.email }).sort({ createdAt: -1 });
  res.json(jobs);
});

// ✅ GET /api/jobs/:id -> fetch a single job
router.get("/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (err) {
    console.error("GET /jobs/:id error:", err);
    res.status(400).json({ message: err.message || "Failed to fetch job" });
  }
});

// PUT /api/jobs/:id -> update job
router.put("/:id", async (req, res) => {
  try {
    const updated = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Job not found" });
    res.json(updated);
  } catch (err) {
    console.error("PUT /jobs/:id error:", err);
    res.status(400).json({ message: err.message || "Failed to update job" });
  }
});

// DELETE /api/jobs/:id -> delete job
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Job.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Job not found" });
    res.json({ ok: true });
  } catch (err) {
    console.error("DELETE /jobs/:id error:", err);
    res.status(400).json({ message: err.message || "Failed to delete job" });
  }
});

module.exports = router;
