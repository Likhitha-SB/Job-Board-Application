const mongoose = require("mongoose");

const savedJobSchema = new mongoose.Schema({
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: "Job" },
  seekerEmail: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("SavedJob", savedJobSchema);
