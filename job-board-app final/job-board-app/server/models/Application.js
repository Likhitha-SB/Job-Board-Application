// // // // // // // // const mongoose = require("mongoose");

// // // // // // // // const applicationSchema = new mongoose.Schema(
// // // // // // // //   {
// // // // // // // //     jobId: { type: mongoose.Schema.Types.ObjectId, ref: "Job" },
// // // // // // // //     seekerEmail: { type: String, required: true },
// // // // // // // //     status: {
// // // // // // // //       type: String,
// // // // // // // //       enum: ["Pending", "Approved", "Rejected", "Interviewed", "Hired", "Saved"],
// // // // // // // //       default: "Pending",
// // // // // // // //     },
// // // // // // // //   },
// // // // // // // //   { timestamps: true }
// // // // // // // // );

// // // // // // // // module.exports = mongoose.model("Application", applicationSchema);
// // // // // // // // //















// // // // // // // const mongoose = require("mongoose"); // make sure mongoose is imported at top

// // // // // // // router.post("/apply", async (req, res) => {
// // // // // // //   try {
// // // // // // //     const { jobId, seekerEmail } = req.body;

// // // // // // //     if (!jobId || !seekerEmail) {
// // // // // // //       return res.status(400).json({ message: "JobId and seekerEmail required" });
// // // // // // //     }

// // // // // // //     const existing = await Application.findOne({
// // // // // // //       jobId,
// // // // // // //       seekerEmail,
// // // // // // //       status: { $ne: "Saved" },
// // // // // // //     });
// // // // // // //     if (existing) return res.status(400).json({ message: "Already applied" });

// // // // // // //     // ✅ Store jobId as ObjectId
// // // // // // //     const app = new Application({
// // // // // // //       jobId: mongoose.Types.ObjectId(jobId),
// // // // // // //       seekerEmail,
// // // // // // //       status: "Pending",
// // // // // // //     });

// // // // // // //     await app.save();

// // // // // // //     res.json(app);
// // // // // // //   } catch (err) {
// // // // // // //     console.error("Apply error:", err);
// // // // // // //     res.status(500).json({ message: "Server error" });
// // // // // // //   }
// // // // // // // });









// // // // // // const mongoose = require("mongoose");

// // // // // // const applicationSchema = new mongoose.Schema({
// // // // // //   jobId: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
// // // // // //   seekerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
// // // // // //   status: { type: String, enum: ["Applied", "Saved"], default: "Applied" },
// // // // // // });

// // // // // // module.exports = mongoose.model("Application", applicationSchema);




// // // // // const mongoose = require("mongoose");

// // // // // const applicationSchema = new mongoose.Schema(
// // // // //   {
// // // // //     user: {
// // // // //       type: mongoose.Schema.Types.ObjectId,
// // // // //       ref: "User",
// // // // //       required: true,
// // // // //     },
// // // // //     job: {
// // // // //       type: mongoose.Schema.Types.ObjectId,
// // // // //       ref: "Job",
// // // // //       required: true,
// // // // //     },
// // // // //     // Snapshot of job details at the time of applying
// // // // //     jobTitle: String,
// // // // //     company: String,
// // // // //     description: String,
// // // // //     location: String,
// // // // //     salary: String,
// // // // //     website: String,

// // // // //     // Snapshot of user details
// // // // //     userName: String,
// // // // //     userEmail: String,
// // // // //   },
// // // // //   { timestamps: true }
// // // // // );

// // // // // module.exports = mongoose.model("Application", applicationSchema);












// // // // //working

// // // // // server/models/Application.js
// // // // const mongoose = require("mongoose");

// // // // const applicationSchema = new mongoose.Schema(
// // // //   {
// // // //     jobId: {
// // // //       type: mongoose.Schema.Types.ObjectId,
// // // //       ref: "Job",
// // // //       required: true,
// // // //     },
// // // //     seekerEmail: {
// // // //       type: String,
// // // //       required: true,
// // // //     },
// // // //     status: {
// // // //       type: String,
// // // //       enum: ["Pending", "Saved", "Accepted", "Rejected"],
// // // //       default: "Pending",
// // // //     },
// // // //   },
// // // //   { timestamps: true }
// // // // );

// // // // module.exports = mongoose.model("Application", applicationSchema);








// // // const mongoose = require("mongoose");

// // // const applicationSchema = new mongoose.Schema({
// // //   jobId: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
// // //   seekerEmail: { type: String, required: true },
// // //   status: { type: String, default: "Applied" },
// // //   employerEmail: { type: String, required: true }, // ✅ must exist
// // // }, { timestamps: true });

// // // module.exports = mongoose.model("Application", applicationSchema);



// // // server/models/Application.js
// // const mongoose = require("mongoose");

// // const applicationSchema = new mongoose.Schema(
// //   {
// //     jobId: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
// //     seekerEmail: { type: String, required: true },
// //     // keep this not-required to avoid breaking older docs
// //     employerEmail: { type: String },

// //     status: {
// //       type: String,
// //       enum: ["Pending", "Applied", "Saved", "Interview", "Hired", "Rejected"],
// //       default: "Pending",
// //     },
// //   },
// //   { timestamps: true }
// // );

// // module.exports = mongoose.model("Application", applicationSchema);






// const mongoose = require("mongoose");

// const applicationSchema = new mongoose.Schema({
//   jobId: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
//   seekerEmail: { type: String, required: true },
//   employerEmail: { type: String, required: true }, // 👈 VERY IMPORTANT
//   status: { type: String, default: "Applied" },    // Applied | Saved | Rejected | Hired
//   createdAt: { type: Date, default: Date.now }
// });

// module.exports = mongoose.model("Application", applicationSchema);



const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
  seekerEmail: { type: String, required: true },
  employerEmail: { type: String, required: true },
  status: {
    type: String,
    enum: ["Applied", "Saved", "Shortlisted", "Rejected"],
    default: "Applied",
  },
}, { timestamps: true });

// ✅ Prevent OverwriteModelError
module.exports = mongoose.models.Application || mongoose.model("Application", applicationSchema);
