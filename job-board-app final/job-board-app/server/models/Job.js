// const mongoose = require("mongoose");

// const jobSchema = new mongoose.Schema({
//   title: String,
//   companyName: String,
//   companyWebsite: String,
//   location: String,
//   salary: String,
//   jobType: String,
//   description: String,
//   requirements: String,
//   deadline: String,
//   postedBy: { type: String, required: true },  // ✅ this must exist
// });

// module.exports = mongoose.model("Job", jobSchema);



// models/Job.js
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    companyName: { type: String, required: true },
    companyWebsite: { type: String },
    location: { type: String, required: true },
    salary: { type: String },
    jobType: { type: String, enum: ["Full-time", "Part-time", "Internship"], default: "Full-time" },
    description: { type: String, required: true },
    requirements: [{ type: String }], // array of strings
    deadline: { type: String, required: true },
    postedBy: { type: String, required: true }, // employer email
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
