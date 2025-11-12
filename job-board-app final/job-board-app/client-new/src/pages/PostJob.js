// // // // // // import React, { useState } from "react";

// // // // // // export default function PostJob() {
// // // // // //   const user = JSON.parse(localStorage.getItem("user"));
// // // // // //   const [job, setJob] = useState({
// // // // // //     title: "",
// // // // // //     description: "",
// // // // // //     location: "",
// // // // // //     salary: "",
// // // // // //     jobType: "Full-time",
// // // // // //     workMode: "Onsite",
// // // // // //     companyName: "",
// // // // // //     companyAbout: "",
// // // // // //     companyWebsite: "",
// // // // // //   });

// // // // // //   const handleChange = (e) => {
// // // // // //     const { name, value } = e.target;
// // // // // //     setJob({ ...job, [name]: value });
// // // // // //   };

// // // // // //   const handleSubmit = async (e) => {
// // // // // //     e.preventDefault();

// // // // // //     try {
// // // // // //       const response = await fetch("http://localhost:5000/api/jobs", {
// // // // // //         method: "POST",
// // // // // //         headers: { "Content-Type": "application/json" },
// // // // // //         body: JSON.stringify({ ...job, postedBy: user?.email || "anonymous" }),
// // // // // //       });

// // // // // //       if (response.ok) {
// // // // // //         alert("✅ Job Posted Successfully!");
// // // // // //         setJob({
// // // // // //           title: "",
// // // // // //           description: "",
// // // // // //           location: "",
// // // // // //           salary: "",
// // // // // //           jobType: "Full-time",
// // // // // //           workMode: "Onsite",
// // // // // //           companyName: "",
// // // // // //           companyAbout: "",
// // // // // //           companyWebsite: "",
// // // // // //         });
// // // // // //       } else {
// // // // // //         const errorData = await response.json();
// // // // // //         alert("❌ Failed to post job: " + errorData.error);
// // // // // //       }
// // // // // //     } catch (err) {
// // // // // //       console.error("Error:", err);
// // // // // //       alert("⚠ Something went wrong!");
// // // // // //     }
// // // // // //   };

// // // // // //   return (
// // // // // //     <div style={{ maxWidth: "700px", margin: "0 auto", padding: "30px" }}>
// // // // // //       <div
// // // // // //         style={{
// // // // // //           background: "#fff",
// // // // // //           borderRadius: "12px",
// // // // // //           padding: "30px",
// // // // // //           boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
// // // // // //         }}
// // // // // //       >
// // // // // //         <h2 style={{ textAlign: "center", marginBottom: "25px", color: "#2c3e50" }}>
// // // // // //           📝 Post a Job
// // // // // //         </h2>

// // // // // //         <form onSubmit={handleSubmit} style={{ display: "grid", gap: "20px" }}>
// // // // // //           {/* Job Title */}
// // // // // //           <div>
// // // // // //             <label style={{ fontWeight: "600" }}>Job Title</label>
// // // // // //             <input
// // // // // //               type="text"
// // // // // //               name="title"
// // // // // //               value={job.title}
// // // // // //               onChange={handleChange}
// // // // // //               required
// // // // // //               placeholder="e.g., Software Engineer"
// // // // // //               style={inputStyle}
// // // // // //             />
// // // // // //           </div>

// // // // // //           {/* Description */}
// // // // // //           <div>
// // // // // //             <label style={{ fontWeight: "600" }}>Job Description</label>
// // // // // //             <textarea
// // // // // //               name="description"
// // // // // //               value={job.description}
// // // // // //               onChange={handleChange}
// // // // // //               required
// // // // // //               placeholder="Brief description about the role"
// // // // // //               rows="4"
// // // // // //               style={{ ...inputStyle, resize: "none" }}
// // // // // //             />
// // // // // //           </div>

// // // // // //           {/* Location + Salary */}
// // // // // //           <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
// // // // // //             <div>
// // // // // //               <label style={{ fontWeight: "600" }}>Location</label>
// // // // // //               <input
// // // // // //                 type="text"
// // // // // //                 name="location"
// // // // // //                 value={job.location}
// // // // // //                 onChange={handleChange}
// // // // // //                 required
// // // // // //                 placeholder="e.g., Bangalore"
// // // // // //                 style={inputStyle}
// // // // // //               />
// // // // // //             </div>
// // // // // //             <div>
// // // // // //               <label style={{ fontWeight: "600" }}>Salary</label>
// // // // // //               <input
// // // // // //                 type="text"
// // // // // //                 name="salary"
// // // // // //                 value={job.salary}
// // // // // //                 onChange={handleChange}
// // // // // //                 placeholder="e.g., ₹10,00,000"
// // // // // //                 style={inputStyle}
// // // // // //               />
// // // // // //             </div>
// // // // // //           </div>

// // // // // //           {/* Job Type + Work Mode */}
// // // // // //           <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
// // // // // //             <div>
// // // // // //               <label style={{ fontWeight: "600" }}>Job Type</label>
// // // // // //               <select
// // // // // //                 name="jobType"
// // // // // //                 value={job.jobType}
// // // // // //                 onChange={handleChange}
// // // // // //                 style={inputStyle}
// // // // // //               >
// // // // // //                 <option>Full-time</option>
// // // // // //                 <option>Part-time</option>
// // // // // //                 <option>Internship</option>
// // // // // //                 <option>Contract</option>
// // // // // //               </select>
// // // // // //             </div>
// // // // // //             <div>
// // // // // //               <label style={{ fontWeight: "600" }}>Work Mode</label>
// // // // // //               <select
// // // // // //                 name="workMode"
// // // // // //                 value={job.workMode}
// // // // // //                 onChange={handleChange}
// // // // // //                 style={inputStyle}
// // // // // //               >
// // // // // //                 <option>Onsite</option>
// // // // // //                 <option>Remote</option>
// // // // // //                 <option>Hybrid</option>
// // // // // //               </select>
// // // // // //             </div>
// // // // // //           </div>

// // // // // //           {/* Company Info */}
// // // // // //           <div>
// // // // // //             <label style={{ fontWeight: "600" }}>Company Name</label>
// // // // // //             <input
// // // // // //               type="text"
// // // // // //               name="companyName"
// // // // // //               value={job.companyName}
// // // // // //               onChange={handleChange}
// // // // // //               required
// // // // // //               placeholder="e.g., Infosys"
// // // // // //               style={inputStyle}
// // // // // //             />
// // // // // //           </div>

// // // // // //           <div>
// // // // // //             <label style={{ fontWeight: "600" }}>About Company</label>
// // // // // //             <textarea
// // // // // //               name="companyAbout"
// // // // // //               value={job.companyAbout}
// // // // // //               onChange={handleChange}
// // // // // //               placeholder="Short description about the company"
// // // // // //               rows="3"
// // // // // //               style={{ ...inputStyle, resize: "none" }}
// // // // // //             />
// // // // // //           </div>

// // // // // //           <div>
// // // // // //             <label style={{ fontWeight: "600" }}>Company Website</label>
// // // // // //             <input
// // // // // //               type="url"
// // // // // //               name="companyWebsite"
// // // // // //               value={job.companyWebsite}
// // // // // //               onChange={handleChange}
// // // // // //               placeholder="https://example.com"
// // // // // //               style={inputStyle}
// // // // // //             />
// // // // // //           </div>

// // // // // //           {/* Submit Button */}
// // // // // //           <button
// // // // // //             type="submit"
// // // // // //             style={{
// // // // // //               background: "#3498db",
// // // // // //               color: "white",
// // // // // //               padding: "12px",
// // // // // //               border: "none",
// // // // // //               borderRadius: "6px",
// // // // // //               fontSize: "16px",
// // // // // //               cursor: "pointer",
// // // // // //             }}
// // // // // //           >
// // // // // //             🚀 Post Job
// // // // // //           </button>
// // // // // //         </form>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // }

// // // // // // // Reusable input style
// // // // // // const inputStyle = {
// // // // // //   width: "100%",
// // // // // //   padding: "10px",
// // // // // //   marginTop: "6px",
// // // // // //   border: "1px solid #ccc",
// // // // // //   borderRadius: "6px",
// // // // // //   fontSize: "15px",
// // // // // // };
















// // // // // // import React, { useState } from "react";

// // // // // // export default function PostJob() {
// // // // // //   const user = JSON.parse(localStorage.getItem("user"));
// // // // // //   const [job, setJob] = useState({
// // // // // //     title: "",
// // // // // //     description: "",
// // // // // //     location: "",
// // // // // //     salary: "",
// // // // // //     jobType: "Full-time",
// // // // // //     workMode: "Onsite",
// // // // // //     companyName: "",
// // // // // //     companyAbout: "",
// // // // // //     companyWebsite: "",
// // // // // //     requirements: "",
// // // // // //     deadline: "",
// // // // // //   });

// // // // // //   const handleChange = (e) => {
// // // // // //     const { name, value } = e.target;
// // // // // //     setJob({ ...job, [name]: value });
// // // // // //   };

// // // // // //   const handleSubmit = async (e) => {
// // // // // //     e.preventDefault();

// // // // // //     try {
// // // // // //       const response = await fetch("http://localhost:5000/api/jobs", {
// // // // // //         method: "POST",
// // // // // //         headers: { "Content-Type": "application/json" },
// // // // // //         body: JSON.stringify({
// // // // // //           ...job,
// // // // // //           requirements: job.requirements
// // // // // //             ? job.requirements.split(",").map((r) => r.trim())
// // // // // //             : [],
// // // // // //           postedBy: user?.email || "anonymous",
// // // // // //         }),
// // // // // //       });

// // // // // //       if (response.ok) {
// // // // // //         alert("✅ Job Posted Successfully!");
// // // // // //         setJob({
// // // // // //           title: "",
// // // // // //           description: "",
// // // // // //           location: "",
// // // // // //           salary: "",
// // // // // //           jobType: "Full-time",
// // // // // //           workMode: "Onsite",
// // // // // //           companyName: "",
// // // // // //           companyAbout: "",
// // // // // //           companyWebsite: "",
// // // // // //           requirements: "",
// // // // // //           deadline: "",
// // // // // //         });
// // // // // //       } else {
// // // // // //         const errorData = await response.json();
// // // // // //         alert("❌ Failed to post job: " + errorData.error);
// // // // // //       }
// // // // // //     } catch (err) {
// // // // // //       console.error("Error:", err);
// // // // // //       alert("⚠ Something went wrong!");
// // // // // //     }
// // // // // //   };

// // // // // //   return (
// // // // // //     <div style={{ maxWidth: "700px", margin: "0 auto", padding: "30px" }}>
// // // // // //       <div
// // // // // //         style={{
// // // // // //           background: "#fff",
// // // // // //           borderRadius: "12px",
// // // // // //           padding: "30px",
// // // // // //           boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
// // // // // //         }}
// // // // // //       >
// // // // // //         <h2 style={{ textAlign: "center", marginBottom: "25px", color: "#2c3e50" }}>
// // // // // //           📝 Post a Job
// // // // // //         </h2>

// // // // // //         <form onSubmit={handleSubmit} style={{ display: "grid", gap: "20px" }}>
// // // // // //           {/* Job Title */}
// // // // // //           <div>
// // // // // //             <label style={{ fontWeight: "600" }}>Job Title</label>
// // // // // //             <input
// // // // // //               type="text"
// // // // // //               name="title"
// // // // // //               value={job.title}
// // // // // //               onChange={handleChange}
// // // // // //               required
// // // // // //               placeholder="e.g., Software Engineer"
// // // // // //               style={inputStyle}
// // // // // //             />
// // // // // //           </div>

// // // // // //           {/* Description */}
// // // // // //           <div>
// // // // // //             <label style={{ fontWeight: "600" }}>Job Description</label>
// // // // // //             <textarea
// // // // // //               name="description"
// // // // // //               value={job.description}
// // // // // //               onChange={handleChange}
// // // // // //               required
// // // // // //               placeholder="Brief description about the role"
// // // // // //               rows="4"
// // // // // //               style={{ ...inputStyle, resize: "none" }}
// // // // // //             />
// // // // // //           </div>

// // // // // //           {/* Location + Salary */}
// // // // // //           <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
// // // // // //             <div>
// // // // // //               <label style={{ fontWeight: "600" }}>Location</label>
// // // // // //               <input
// // // // // //                 type="text"
// // // // // //                 name="location"
// // // // // //                 value={job.location}
// // // // // //                 onChange={handleChange}
// // // // // //                 required
// // // // // //                 placeholder="e.g., Bangalore"
// // // // // //                 style={inputStyle}
// // // // // //               />
// // // // // //             </div>
// // // // // //             <div>
// // // // // //               <label style={{ fontWeight: "600" }}>Salary</label>
// // // // // //               <input
// // // // // //                 type="text"
// // // // // //                 name="salary"
// // // // // //                 value={job.salary}
// // // // // //                 onChange={handleChange}
// // // // // //                 placeholder="e.g., ₹10,00,000"
// // // // // //                 style={inputStyle}
// // // // // //               />
// // // // // //             </div>
// // // // // //           </div>

// // // // // //           {/* Job Type + Work Mode */}
// // // // // //           <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
// // // // // //             <div>
// // // // // //               <label style={{ fontWeight: "600" }}>Job Type</label>
// // // // // //               <select
// // // // // //                 name="jobType"
// // // // // //                 value={job.jobType}
// // // // // //                 onChange={handleChange}
// // // // // //                 style={inputStyle}
// // // // // //               >
// // // // // //                 <option>Full-time</option>
// // // // // //                 <option>Part-time</option>
// // // // // //                 <option>Internship</option>
// // // // // //                 <option>Contract</option>
// // // // // //               </select>
// // // // // //             </div>
// // // // // //             <div>
// // // // // //               <label style={{ fontWeight: "600" }}>Work Mode</label>
// // // // // //               <select
// // // // // //                 name="workMode"
// // // // // //                 value={job.workMode}
// // // // // //                 onChange={handleChange}
// // // // // //                 style={inputStyle}
// // // // // //               >
// // // // // //                 <option>Onsite</option>
// // // // // //                 <option>Remote</option>
// // // // // //                 <option>Hybrid</option>
// // // // // //               </select>
// // // // // //             </div>
// // // // // //           </div>

// // // // // //           {/* Requirements */}
// // // // // //           <div>
// // // // // //             <label style={{ fontWeight: "600" }}>Requirements</label>
// // // // // //             <textarea
// // // // // //               name="requirements"
// // // // // //               value={job.requirements}
// // // // // //               onChange={handleChange}
// // // // // //               placeholder="e.g., React, Node.js, MongoDB"
// // // // // //               rows="3"
// // // // // //               style={{ ...inputStyle, resize: "none" }}
// // // // // //             />
// // // // // //             <small style={{ color: "gray" }}>
// // // // // //               Separate skills with commas
// // // // // //             </small>
// // // // // //           </div>

// // // // // //           {/* Deadline */}
// // // // // //           <div>
// // // // // //             <label style={{ fontWeight: "600" }}>Application Deadline</label>
// // // // // //             <input
// // // // // //               type="date"
// // // // // //               name="deadline"
// // // // // //               value={job.deadline}
// // // // // //               onChange={handleChange}
// // // // // //               style={inputStyle}
// // // // // //             />
// // // // // //           </div>

// // // // // //           {/* Company Info */}
// // // // // //           <div>
// // // // // //             <label style={{ fontWeight: "600" }}>Company Name</label>
// // // // // //             <input
// // // // // //               type="text"
// // // // // //               name="companyName"
// // // // // //               value={job.companyName}
// // // // // //               onChange={handleChange}
// // // // // //               required
// // // // // //               placeholder="e.g., Infosys"
// // // // // //               style={inputStyle}
// // // // // //             />
// // // // // //           </div>

// // // // // //           <div>
// // // // // //             <label style={{ fontWeight: "600" }}>About Company</label>
// // // // // //             <textarea
// // // // // //               name="companyAbout"
// // // // // //               value={job.companyAbout}
// // // // // //               onChange={handleChange}
// // // // // //               placeholder="Short description about the company"
// // // // // //               rows="3"
// // // // // //               style={{ ...inputStyle, resize: "none" }}
// // // // // //             />
// // // // // //           </div>

// // // // // //           <div>
// // // // // //             <label style={{ fontWeight: "600" }}>Company Website</label>
// // // // // //             <input
// // // // // //               type="url"
// // // // // //               name="companyWebsite"
// // // // // //               value={job.companyWebsite}
// // // // // //               onChange={handleChange}
// // // // // //               placeholder="https://example.com"
// // // // // //               style={inputStyle}
// // // // // //             />
// // // // // //           </div>

// // // // // //           {/* Submit Button */}
// // // // // //           <button
// // // // // //             type="submit"
// // // // // //             style={{
// // // // // //               background: "#3498db",
// // // // // //               color: "white",
// // // // // //               padding: "12px",
// // // // // //               border: "none",
// // // // // //               borderRadius: "6px",
// // // // // //               fontSize: "16px",
// // // // // //               cursor: "pointer",
// // // // // //             }}
// // // // // //           >
// // // // // //             🚀 Post Job
// // // // // //           </button>
// // // // // //         </form>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // }

// // // // // // // Reusable input style
// // // // // // const inputStyle = {
// // // // // //   width: "100%",
// // // // // //   padding: "10px",
// // // // // //   marginTop: "6px",
// // // // // //   border: "1px solid #ccc",
// // // // // //   borderRadius: "6px",
// // // // // //   fontSize: "15px",
// // // // // // };
























// // // // // // import React, { useEffect, useState } from "react";

// // // // // // export default function EmployerDashboard() {
// // // // // //   const user = JSON.parse(localStorage.getItem("user"));
// // // // // //   const [activeTab, setActiveTab] = useState("jobs"); // "jobs" | "applications"
// // // // // //   const [jobs, setJobs] = useState([]);
// // // // // //   const [applications, setApplications] = useState([]);

// // // // // //   // ✅ Fetch jobs posted by this employer
// // // // // //   useEffect(() => {
// // // // // //     const fetchJobs = async () => {
// // // // // //       try {
// // // // // //         const res = await fetch(
// // // // // //           `http://localhost:5000/api/jobs?postedBy=${user.email}`
// // // // // //         );
// // // // // //         const data = await res.json();
// // // // // //         setJobs(data);
// // // // // //       } catch (err) {
// // // // // //         console.error("Error fetching jobs:", err);
// // // // // //       }
// // // // // //     };
// // // // // //     fetchJobs();
// // // // // //   }, [user.email]);

// // // // // //   // ✅ Fetch applications for those jobs (with job details)
// // // // // //   useEffect(() => {
// // // // // //     const fetchApps = async () => {
// // // // // //       try {
// // // // // //         const res = await fetch(
// // // // // //           `http://localhost:5000/api/applications/employer/${user.email}`
// // // // // //         );
// // // // // //         const data = await res.json();

// // // // // //         // 🔑 Ensure job details are included (fetch if only jobId string)
// // // // // //         const appsWithJobs = await Promise.all(
// // // // // //           data.map(async (app) => {
// // // // // //             if (app.jobId && typeof app.jobId === "string") {
// // // // // //               const jobRes = await fetch(`http://localhost:5000/api/jobs/${app.jobId}`);
// // // // // //               const jobData = await jobRes.json();
// // // // // //               return { ...app, jobId: jobData };
// // // // // //             }
// // // // // //             return app;
// // // // // //           })
// // // // // //         );

// // // // // //         setApplications(appsWithJobs);
// // // // // //       } catch (err) {
// // // // // //         console.error("Error fetching applications:", err);
// // // // // //       }
// // // // // //     };
// // // // // //     fetchApps();
// // // // // //   }, [user.email]);

// // // // // //   // ✅ Update application status (KEEP job title)
// // // // // //   const updateStatus = async (id, status) => {
// // // // // //     try {
// // // // // //       const res = await fetch(`http://localhost:5000/api/applications/${id}`, {
// // // // // //         method: "PUT",
// // // // // //         headers: { "Content-Type": "application/json" },
// // // // // //         body: JSON.stringify({ status }),
// // // // // //       });

// // // // // //       if (res.ok) {
// // // // // //         const updated = await res.json();

// // // // // //         // 🔑 Ensure jobId is not lost after updating
// // // // // //         setApplications((prev) =>
// // // // // //           prev.map((app) =>
// // // // // //             app._id === id ? { ...app, status: updated.status } : app
// // // // // //           )
// // // // // //         );
// // // // // //       }
// // // // // //     } catch (err) {
// // // // // //       console.error("Error updating status:", err);
// // // // // //     }
// // // // // //   };

// // // // // //   return (
// // // // // //     <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
// // // // // //       <h2>Employer Dashboard</h2>
// // // // // //       <p>Welcome, {user.email}</p>

// // // // // //       {/* ✅ Tabs */}
// // // // // //       <div style={{ marginBottom: "20px" }}>
// // // // // //         <button
// // // // // //           onClick={() => setActiveTab("jobs")}
// // // // // //           style={activeTab === "jobs" ? tabActive : tabStyle}
// // // // // //         >
// // // // // //           My Jobs
// // // // // //         </button>
// // // // // //         <button
// // // // // //           onClick={() => setActiveTab("applications")}
// // // // // //           style={activeTab === "applications" ? tabActive : tabStyle}
// // // // // //         >
// // // // // //           Applications
// // // // // //         </button>
// // // // // //       </div>

// // // // // //       {/* ✅ Jobs Table */}
// // // // // //       {activeTab === "jobs" && (
// // // // // //         <table style={tableStyle}>
// // // // // //           <thead>
// // // // // //             <tr>
// // // // // //               <th style={thStyle}>Title</th>
// // // // // //               <th style={thStyle}>Company</th>
// // // // // //               <th style={thStyle}>Location</th>
// // // // // //               <th style={thStyle}>Salary</th>
// // // // // //               <th style={thStyle}>Type</th>
// // // // // //               <th style={thStyle}>Description</th>
// // // // // //               <th style={thStyle}>Requirements</th>
// // // // // //               <th style={thStyle}>Deadline</th>
// // // // // //               <th style={thStyle}>Website</th>
// // // // // //             </tr>
// // // // // //           </thead>
// // // // // //           <tbody>
// // // // // //             {jobs.length > 0 ? (
// // // // // //               jobs.map((job) => (
// // // // // //                 <tr key={job._id}>
// // // // // //                   <td style={tdStyle}>{job.title}</td>
// // // // // //                   {/* ✅ Fixed Company */}
// // // // // //                   <td style={tdStyle}>{job.companyName}</td>
// // // // // //                   <td style={tdStyle}>{job.location}</td>
// // // // // //                   <td style={tdStyle}>{job.salary}</td>
// // // // // //                   <td style={tdStyle}>{job.jobType}</td>
// // // // // //                   <td style={tdStyle}>{job.description}</td>
// // // // // //                   <td style={tdStyle}>{job.requirements}</td>
// // // // // //                   <td style={tdStyle}>{job.deadline}</td>
// // // // // //                   {/* ✅ Fixed Website */}
// // // // // //                   <td style={tdStyle}>
// // // // // //                     {job.companyWebsite ? (
// // // // // //                       <a href={job.companyWebsite} target="_blank" rel="noreferrer">
// // // // // //                         {job.companyWebsite}
// // // // // //                       </a>
// // // // // //                     ) : (
// // // // // //                       "N/A"
// // // // // //                     )}
// // // // // //                   </td>
// // // // // //                 </tr>
// // // // // //               ))
// // // // // //             ) : (
// // // // // //               <tr>
// // // // // //                 <td style={tdStyle} colSpan="9" align="center">
// // // // // //                   No jobs posted yet.
// // // // // //                 </td>
// // // // // //               </tr>
// // // // // //             )}
// // // // // //           </tbody>
// // // // // //         </table>
// // // // // //       )}

// // // // // //       {/* ✅ Applications Table */}
// // // // // //       {activeTab === "applications" && (
// // // // // //         <table style={tableStyle}>
// // // // // //           <thead>
// // // // // //             <tr>
// // // // // //               <th style={thStyle}>Job Title</th>
// // // // // //               <th style={thStyle}>Seeker Email</th>
// // // // // //               <th style={thStyle}>Status</th>
// // // // // //               <th style={thStyle}>Actions</th>
// // // // // //             </tr>
// // // // // //           </thead>
// // // // // //           <tbody>
// // // // // //             {applications.length > 0 ? (
// // // // // //               applications.map((app) => (
// // // // // //                 <tr key={app._id}>
// // // // // //                   <td style={tdStyle}>{app.jobId?.title || "Unknown Job"}</td>
// // // // // //                   <td style={tdStyle}>{app.seekerEmail}</td>
// // // // // //                   <td style={tdStyle}>{app.status}</td>
// // // // // //                   <td style={tdStyle}>
// // // // // //                     {/* 🔽 Dropdown for updating status */}
// // // // // //                     <select
// // // // // //                       value={app.status}
// // // // // //                       onChange={(e) => updateStatus(app._id, e.target.value)}
// // // // // //                       style={dropdownStyle}
// // // // // //                     >
// // // // // //                       <option value="Pending">Pending</option>
// // // // // //                       <option value="Interviewed">Interviewed</option>
// // // // // //                       <option value="Hired">Hired</option>
// // // // // //                       <option value="Rejected">Rejected</option>
// // // // // //                     </select>
// // // // // //                   </td>
// // // // // //                 </tr>
// // // // // //               ))
// // // // // //             ) : (
// // // // // //               <tr>
// // // // // //                 <td style={tdStyle} colSpan="4" align="center">
// // // // // //                   No applications yet.
// // // // // //                 </td>
// // // // // //               </tr>
// // // // // //             )}
// // // // // //           </tbody>
// // // // // //         </table>
// // // // // //       )}
// // // // // //     </div>
// // // // // //   );
// // // // // // }

// // // // // // // ✅ Styles
// // // // // // const tableStyle = {
// // // // // //   width: "100%",
// // // // // //   borderCollapse: "collapse",
// // // // // //   marginTop: "10px",
// // // // // // };

// // // // // // const thStyle = {
// // // // // //   border: "1px solid #ddd",
// // // // // //   padding: "10px",
// // // // // //   background: "#f4f4f4",
// // // // // //   textAlign: "left",
// // // // // // };

// // // // // // const tdStyle = {
// // // // // //   border: "1px solid #ddd",
// // // // // //   padding: "10px",
// // // // // // };

// // // // // // const tabStyle = {
// // // // // //   padding: "10px 20px",
// // // // // //   cursor: "pointer",
// // // // // //   border: "1px solid #ccc",
// // // // // //   borderBottom: "none",
// // // // // //   background: "#eee",
// // // // // // };

// // // // // // const tabActive = {
// // // // // //   ...tabStyle,
// // // // // //   background: "#fff",
// // // // // //   fontWeight: "bold",
// // // // // // };

// // // // // // // 🔽 Dropdown style
// // // // // // const dropdownStyle = {
// // // // // //   padding: "5px",
// // // // // //   border: "1px solid #ccc",
// // // // // //   borderRadius: "4px",
// // // // // // };








// // // // // import React, { useState } from "react";

// // // // // export default function PostJob() {
// // // // //   const [form, setForm] = useState({
// // // // //     title: "",
// // // // //     companyName: "",
// // // // //     companyWebsite: "",
// // // // //     location: "",
// // // // //     salary: "",
// // // // //     jobType: "Full-time",
// // // // //     description: "",
// // // // //     requirements: "",
// // // // //     deadline: "",
// // // // //   });

// // // // //   const handleChange = (e) => {
// // // // //     setForm({ ...form, [e.target.name]: e.target.value });
// // // // //   };

// // // // //   const handleSubmit = async (e) => {
// // // // //     e.preventDefault();
// // // // //     const user = JSON.parse(localStorage.getItem("user"));
// // // // //     const res = await fetch("http://localhost:5000/api/jobs", {
// // // // //       method: "POST",
// // // // //       headers: { "Content-Type": "application/json" },
// // // // //       body: JSON.stringify({ ...form, postedBy: user.email }),
// // // // //     });
// // // // //     if (res.ok) {
// // // // //       alert("Job posted successfully!");
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
// // // // //       <h2>Post a Job</h2>
// // // // //       <form onSubmit={handleSubmit}>
// // // // //         <input
// // // // //           type="text"
// // // // //           name="title"
// // // // //           placeholder="Job Title"
// // // // //           value={form.title}
// // // // //           onChange={handleChange}
// // // // //           required
// // // // //           style={inputStyle}
// // // // //         />
// // // // //         <input
// // // // //           type="text"
// // // // //           name="companyName"
// // // // //           placeholder="Company Name"
// // // // //           value={form.companyName}
// // // // //           onChange={handleChange}
// // // // //           required
// // // // //           style={inputStyle}
// // // // //         />
// // // // //         <input
// // // // //           type="text"
// // // // //           name="companyWebsite"
// // // // //           placeholder="Company Website"
// // // // //           value={form.companyWebsite}
// // // // //           onChange={handleChange}
// // // // //           style={inputStyle}
// // // // //         />
// // // // //         <input
// // // // //           type="text"
// // // // //           name="location"
// // // // //           placeholder="Location"
// // // // //           value={form.location}
// // // // //           onChange={handleChange}
// // // // //           required
// // // // //           style={inputStyle}
// // // // //         />
// // // // //         <input
// // // // //           type="text"
// // // // //           name="salary"
// // // // //           placeholder="Salary"
// // // // //           value={form.salary}
// // // // //           onChange={handleChange}
// // // // //           style={inputStyle}
// // // // //         />
// // // // //         <select
// // // // //           name="jobType"
// // // // //           value={form.jobType}
// // // // //           onChange={handleChange}
// // // // //           style={inputStyle}
// // // // //         >
// // // // //           <option value="Full-time">Full-time</option>
// // // // //           <option value="Part-time">Part-time</option>
// // // // //           <option value="Internship">Internship</option>
// // // // //         </select>
// // // // //         <textarea
// // // // //           name="description"
// // // // //           placeholder="Job Description"
// // // // //           value={form.description}
// // // // //           onChange={handleChange}
// // // // //           required
// // // // //           style={inputStyle}
// // // // //         />
// // // // //         <textarea
// // // // //           name="requirements"
// // // // //           placeholder="Job Requirements"
// // // // //           value={form.requirements}
// // // // //           onChange={handleChange}
// // // // //           required
// // // // //           style={inputStyle}
// // // // //         />
// // // // //         <input
// // // // //           type="date"
// // // // //           name="deadline"
// // // // //           value={form.deadline}
// // // // //           onChange={handleChange}
// // // // //           required
// // // // //           style={inputStyle}
// // // // //         />
// // // // //         <button type="submit" style={btnStyle}>
// // // // //           Post Job
// // // // //         </button>
// // // // //       </form>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // const inputStyle = {
// // // // //   width: "100%",
// // // // //   margin: "10px 0",
// // // // //   padding: "10px",
// // // // //   border: "1px solid #ccc",
// // // // //   borderRadius: "5px",
// // // // // };

// // // // // const btnStyle = {
// // // // //   padding: "10px 20px",
// // // // //   background: "#2c3e50",
// // // // //   color: "#fff",
// // // // //   border: "none",
// // // // //   borderRadius: "5px",
// // // // //   cursor: "pointer",
// // // // // };

















// // // // // import React, { useState } from "react";

// // // // // export default function PostJob() {
// // // // //   const [form, setForm] = useState({
// // // // //     title: "",
// // // // //     companyName: "",
// // // // //     companyWebsite: "",
// // // // //     location: "",
// // // // //     salary: "",
// // // // //     jobType: "Full-time",
// // // // //     description: "",
// // // // //     requirements: "",
// // // // //     deadline: "",
// // // // //   });

// // // // //   const handleChange = (e) => {
// // // // //     setForm({ ...form, [e.target.name]: e.target.value });
// // // // //   };

// // // // //   const handleSubmit = async (e) => {
// // // // //     e.preventDefault();
// // // // //     const user = JSON.parse(localStorage.getItem("user"));
// // // // //     const res = await fetch("http://localhost:5000/api/jobs", {
// // // // //       method: "POST",
// // // // //       headers: { "Content-Type": "application/json" },
// // // // //       body: JSON.stringify({ ...form, postedBy: user.email }),
// // // // //     });
// // // // //     if (res.ok) {
// // // // //       alert("Job posted successfully!");
// // // // //       setForm({
// // // // //         title: "",
// // // // //         companyName: "",
// // // // //         companyWebsite: "",
// // // // //         location: "",
// // // // //         salary: "",
// // // // //         jobType: "Full-time",
// // // // //         description: "",
// // // // //         requirements: "",
// // // // //         deadline: "",
// // // // //       });
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <div style={containerStyle}>
// // // // //       <h2 style={titleStyle}>Post a Job</h2>
// // // // //       <form onSubmit={handleSubmit} style={formStyle}>
// // // // //         <label style={labelStyle}>Job Title</label>
// // // // //         <input
// // // // //           type="text"
// // // // //           name="title"
// // // // //           value={form.title}
// // // // //           onChange={handleChange}
// // // // //           required
// // // // //           style={inputStyle}
// // // // //         />

// // // // //         <label style={labelStyle}>Company Name</label>
// // // // //         <input
// // // // //           type="text"
// // // // //           name="companyName"
// // // // //           value={form.companyName}
// // // // //           onChange={handleChange}
// // // // //           required
// // // // //           style={inputStyle}
// // // // //         />

// // // // //         <label style={labelStyle}>Company Website</label>
// // // // //         <input
// // // // //           type="text"
// // // // //           name="companyWebsite"
// // // // //           value={form.companyWebsite}
// // // // //           onChange={handleChange}
// // // // //           style={inputStyle}
// // // // //         />

// // // // //         <label style={labelStyle}>Location</label>
// // // // //         <input
// // // // //           type="text"
// // // // //           name="location"
// // // // //           value={form.location}
// // // // //           onChange={handleChange}
// // // // //           required
// // // // //           style={inputStyle}
// // // // //         />

// // // // //         <label style={labelStyle}>Salary</label>
// // // // //         <input
// // // // //           type="text"
// // // // //           name="salary"
// // // // //           value={form.salary}
// // // // //           onChange={handleChange}
// // // // //           style={inputStyle}
// // // // //         />

// // // // //         <label style={labelStyle}>Job Type</label>
// // // // //         <select
// // // // //           name="jobType"
// // // // //           value={form.jobType}
// // // // //           onChange={handleChange}
// // // // //           style={inputStyle}
// // // // //         >
// // // // //           <option value="Full-time">Full-time</option>
// // // // //           <option value="Part-time">Part-time</option>
// // // // //           <option value="Internship">Internship</option>
// // // // //         </select>

// // // // //         <label style={labelStyle}>Job Description</label>
// // // // //         <textarea
// // // // //           name="description"
// // // // //           value={form.description}
// // // // //           onChange={handleChange}
// // // // //           required
// // // // //           style={textareaStyle}
// // // // //         />

// // // // //         <label style={labelStyle}>Requirements</label>
// // // // //         <textarea
// // // // //           name="requirements"
// // // // //           value={form.requirements}
// // // // //           onChange={handleChange}
// // // // //           required
// // // // //           style={textareaStyle}
// // // // //         />

// // // // //         <label style={labelStyle}>Application Deadline</label>
// // // // //         <input
// // // // //           type="date"
// // // // //           name="deadline"
// // // // //           value={form.deadline}
// // // // //           onChange={handleChange}
// // // // //           required
// // // // //           style={inputStyle}
// // // // //         />

// // // // //         <button type="submit" style={btnStyle}>
// // // // //           Post Job
// // // // //         </button>
// // // // //       </form>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // const containerStyle = {
// // // // //   padding: "30px",
// // // // //   maxWidth: "700px",
// // // // //   margin: "40px auto",
// // // // //   background: "#fff",
// // // // //   borderRadius: "10px",
// // // // //   boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
// // // // // };

// // // // // const titleStyle = {
// // // // //   textAlign: "center",
// // // // //   marginBottom: "20px",
// // // // //   color: "#2c3e50",
// // // // // };

// // // // // const formStyle = {
// // // // //   display: "flex",
// // // // //   flexDirection: "column",
// // // // // };

// // // // // const labelStyle = {
// // // // //   marginTop: "10px",
// // // // //   marginBottom: "5px",
// // // // //   fontWeight: "bold",
// // // // //   color: "#444",
// // // // // };

// // // // // const inputStyle = {
// // // // //   width: "100%",
// // // // //   padding: "12px",
// // // // //   border: "1px solid #ccc",
// // // // //   borderRadius: "6px",
// // // // //   fontSize: "14px",
// // // // // };

// // // // // const textareaStyle = {
// // // // //   ...inputStyle,
// // // // //   minHeight: "100px",
// // // // // };

// // // // // const btnStyle = {
// // // // //   marginTop: "20px",
// // // // //   padding: "12px",
// // // // //   background: "#2c3e50",
// // // // //   color: "#fff",
// // // // //   fontSize: "16px",
// // // // //   fontWeight: "bold",
// // // // //   border: "none",
// // // // //   borderRadius: "6px",
// // // // //   cursor: "pointer",
// // // // // };











// // // // // import React, { useState } from "react";

// // // // // export default function PostJob() {
// // // // //   const [form, setForm] = useState({
// // // // //     title: "",
// // // // //     companyName: "",
// // // // //     companyWebsite: "",
// // // // //     location: "",
// // // // //     salary: "",
// // // // //     jobType: "Full-time",
// // // // //     description: "",
// // // // //     requirements: "",
// // // // //     deadline: "",
// // // // //   });

// // // // //   const handleChange = (e) => {
// // // // //     setForm({ ...form, [e.target.name]: e.target.value });
// // // // //   };

// // // // //   const handleSubmit = async (e) => {
// // // // //     e.preventDefault();

// // // // //     const user = JSON.parse(localStorage.getItem("user"));
// // // // //     if (!user || !user.email) {
// // // // //       alert("User not logged in properly.");
// // // // //       return;
// // // // //     }

// // // // //     const API_URL = "http://localhost:5000/api/jobs"; // ✅ clean URL
// // // // //     console.log("Posting to URL:", `"${API_URL}"`);
// // // // //     console.log("Form data:", form, "PostedBy:", user.email);

// // // // //     try {
// // // // //       const res = await fetch(API_URL, {
// // // // //         method: "POST",
// // // // //         headers: { "Content-Type": "application/json" },
// // // // //         body: JSON.stringify({ ...form, postedBy: user.email }),
// // // // //       });

// // // // //       if (!res.ok) {
// // // // //         const errText = await res.text();
// // // // //         alert("Error posting job: " + errText);
// // // // //         console.error("Error response:", errText);
// // // // //         return;
// // // // //       }

// // // // //       const data = await res.json();
// // // // //       console.log("Job posted successfully:", data);
// // // // //       alert("Job posted successfully!");

// // // // //       setForm({
// // // // //         title: "",
// // // // //         companyName: "",
// // // // //         companyWebsite: "",
// // // // //         location: "",
// // // // //         salary: "",
// // // // //         jobType: "Full-time",
// // // // //         description: "",
// // // // //         requirements: "",
// // // // //         deadline: "",
// // // // //       });
// // // // //     } catch (err) {
// // // // //       console.error("Fetch error:", err);
// // // // //       alert("Error posting job. Check console.");
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <div style={containerStyle}>
// // // // //       <h2 style={titleStyle}>Post a Job</h2>
// // // // //       <form onSubmit={handleSubmit} style={formStyle}>
// // // // //         <label style={labelStyle}>Job Title</label>
// // // // //         <input
// // // // //           type="text"
// // // // //           name="title"
// // // // //           value={form.title}
// // // // //           onChange={handleChange}
// // // // //           required
// // // // //           style={inputStyle}
// // // // //         />

// // // // //         <label style={labelStyle}>Company Name</label>
// // // // //         <input
// // // // //           type="text"
// // // // //           name="companyName"
// // // // //           value={form.companyName}
// // // // //           onChange={handleChange}
// // // // //           required
// // // // //           style={inputStyle}
// // // // //         />

// // // // //         <label style={labelStyle}>Company Website</label>
// // // // //         <input
// // // // //           type="text"
// // // // //           name="companyWebsite"
// // // // //           value={form.companyWebsite}
// // // // //           onChange={handleChange}
// // // // //           style={inputStyle}
// // // // //         />

// // // // //         <label style={labelStyle}>Location</label>
// // // // //         <input
// // // // //           type="text"
// // // // //           name="location"
// // // // //           value={form.location}
// // // // //           onChange={handleChange}
// // // // //           required
// // // // //           style={inputStyle}
// // // // //         />

// // // // //         <label style={labelStyle}>Salary</label>
// // // // //         <input
// // // // //           type="text"
// // // // //           name="salary"
// // // // //           value={form.salary}
// // // // //           onChange={handleChange}
// // // // //           style={inputStyle}
// // // // //         />

// // // // //         <label style={labelStyle}>Job Type</label>
// // // // //         <select
// // // // //           name="jobType"
// // // // //           value={form.jobType}
// // // // //           onChange={handleChange}
// // // // //           style={inputStyle}
// // // // //         >
// // // // //           <option value="Full-time">Full-time</option>
// // // // //           <option value="Part-time">Part-time</option>
// // // // //           <option value="Internship">Internship</option>
// // // // //         </select>

// // // // //         <label style={labelStyle}>Job Description</label>
// // // // //         <textarea
// // // // //           name="description"
// // // // //           value={form.description}
// // // // //           onChange={handleChange}
// // // // //           required
// // // // //           style={textareaStyle}
// // // // //         />

// // // // //         <label style={labelStyle}>Requirements</label>
// // // // //         <textarea
// // // // //           name="requirements"
// // // // //           value={form.requirements}
// // // // //           onChange={handleChange}
// // // // //           required
// // // // //           style={textareaStyle}
// // // // //         />

// // // // //         <label style={labelStyle}>Application Deadline</label>
// // // // //         <input
// // // // //           type="date"
// // // // //           name="deadline"
// // // // //           value={form.deadline}
// // // // //           onChange={handleChange}
// // // // //           required
// // // // //           style={inputStyle}
// // // // //         />

// // // // //         <button type="submit" style={btnStyle}>
// // // // //           Post Job
// // // // //         </button>
// // // // //       </form>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // // ✅ Styles
// // // // // const containerStyle = {
// // // // //   padding: "30px",
// // // // //   maxWidth: "700px",
// // // // //   margin: "40px auto",
// // // // //   background: "#fff",
// // // // //   borderRadius: "10px",
// // // // //   boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
// // // // // };

// // // // // const titleStyle = {
// // // // //   textAlign: "center",
// // // // //   marginBottom: "20px",
// // // // //   color: "#2c3e50",
// // // // // };

// // // // // const formStyle = {
// // // // //   display: "flex",
// // // // //   flexDirection: "column",
// // // // // };

// // // // // const labelStyle = {
// // // // //   marginTop: "10px",
// // // // //   marginBottom: "5px",
// // // // //   fontWeight: "bold",
// // // // //   color: "#444",
// // // // // };

// // // // // const inputStyle = {
// // // // //   width: "100%",
// // // // //   padding: "12px",
// // // // //   border: "1px solid #ccc",
// // // // //   borderRadius: "6px",
// // // // //   fontSize: "14px",
// // // // // };

// // // // // const textareaStyle = {
// // // // //   ...inputStyle,
// // // // //   minHeight: "100px",
// // // // // };

// // // // // const btnStyle = {
// // // // //   marginTop: "20px",
// // // // //   padding: "12px",
// // // // //   background: "#2c3e50",
// // // // //   color: "#fff",
// // // // //   fontSize: "16px",
// // // // //   fontWeight: "bold",
// // // // //   border: "none",
// // // // //   borderRadius: "6px",

// // // // //   cursor: "pointer",
// // // // // };






// // // // import React, { useState } from "react";

// // // // export default function PostJob() {
// // // //   const [form, setForm] = useState({
// // // //     title: "",
// // // //     companyName: "",
// // // //     companyWebsite: "",
// // // //     location: "",
// // // //     salary: "",
// // // //     jobType: "Full-time",
// // // //     description: "",
// // // //     requirements: "",
// // // //     deadline: "",
// // // //   });

// // // //   const handleChange = (e) => {
// // // //     setForm({ ...form, [e.target.name]: e.target.value });
// // // //   };

// // // //   const handleSubmit = async (e) => {
// // // //     e.preventDefault();

// // // //     const user = JSON.parse(localStorage.getItem("user"));
// // // //     if (!user || !user.token) {
// // // //       alert("User not logged in properly.");
// // // //       return;
// // // //     }

// // // //     const API_URL = "http://localhost:5000/api/jobs";

// // // //     try {
// // // //       const res = await fetch(API_URL, {
// // // //         method: "POST",
// // // //         headers: {
// // // //           "Content-Type": "application/json",
// // // //           "Authorization": `Bearer ${user.token}`,
// // // //         },
// // // //         // ✅ Add postedBy so backend won't throw error
// // // //         body: JSON.stringify({ ...form, postedBy: user.id || user._id || "employer" }),
// // // //       });

// // // //       if (!res.ok) {
// // // //         const errText = await res.text();
// // // //         alert("Error posting job: " + errText);
// // // //         console.error("Error response:", errText);
// // // //         return;
// // // //       }

// // // //       const data = await res.json();
// // // //       console.log("Job posted successfully:", data);
// // // //       alert("Job posted successfully!");

// // // //       setForm({
// // // //         title: "",
// // // //         companyName: "",
// // // //         companyWebsite: "",
// // // //         location: "",
// // // //         salary: "",
// // // //         jobType: "Full-time",
// // // //         description: "",
// // // //         requirements: "",
// // // //         deadline: "",
// // // //       });
// // // //     } catch (err) {
// // // //       console.error("Fetch error:", err);
// // // //       alert("Error posting job. Check console.");
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div style={containerStyle}>
// // // //       <h2 style={titleStyle}>Post a Job</h2>
// // // //       <form onSubmit={handleSubmit} style={formStyle}>
// // // //         <label style={labelStyle}>Job Title</label>
// // // //         <input
// // // //           type="text"
// // // //           name="title"
// // // //           value={form.title}
// // // //           onChange={handleChange}
// // // //           required
// // // //           style={inputStyle}
// // // //         />

// // // //         <label style={labelStyle}>Company Name</label>
// // // //         <input
// // // //           type="text"
// // // //           name="companyName"
// // // //           value={form.companyName}
// // // //           onChange={handleChange}
// // // //           required
// // // //           style={inputStyle}
// // // //         />

// // // //         <label style={labelStyle}>Company Website</label>
// // // //         <input
// // // //           type="text"
// // // //           name="companyWebsite"
// // // //           value={form.companyWebsite}
// // // //           onChange={handleChange}
// // // //           style={inputStyle}
// // // //         />

// // // //         <label style={labelStyle}>Location</label>
// // // //         <input
// // // //           type="text"
// // // //           name="location"
// // // //           value={form.location}
// // // //           onChange={handleChange}
// // // //           required
// // // //           style={inputStyle}
// // // //         />

// // // //         <label style={labelStyle}>Salary</label>
// // // //         <input
// // // //           type="text"
// // // //           name="salary"
// // // //           value={form.salary}
// // // //           onChange={handleChange}
// // // //           style={inputStyle}
// // // //         />

// // // //         <label style={labelStyle}>Job Type</label>
// // // //         <select
// // // //           name="jobType"
// // // //           value={form.jobType}
// // // //           onChange={handleChange}
// // // //           style={inputStyle}
// // // //         >
// // // //           <option value="Full-time">Full-time</option>
// // // //           <option value="Part-time">Part-time</option>
// // // //           <option value="Internship">Internship</option>
// // // //         </select>

// // // //         <label style={labelStyle}>Job Description</label>
// // // //         <textarea
// // // //           name="description"
// // // //           value={form.description}
// // // //           onChange={handleChange}
// // // //           required
// // // //           style={textareaStyle}
// // // //         />

// // // //         <label style={labelStyle}>Requirements</label>
// // // //         <textarea
// // // //           name="requirements"
// // // //           value={form.requirements}
// // // //           onChange={handleChange}
// // // //           required
// // // //           style={textareaStyle}
// // // //         />

// // // //         <label style={labelStyle}>Application Deadline</label>
// // // //         <input
// // // //           type="date"
// // // //           name="deadline"
// // // //           value={form.deadline}
// // // //           onChange={handleChange}
// // // //           required
// // // //           style={inputStyle}
// // // //         />

// // // //         <button type="submit" style={btnStyle}>
// // // //           Post Job
// // // //         </button>
// // // //       </form>
// // // //     </div>
// // // //   );
// // // // }

// // // // // ✅ Styles
// // // // const containerStyle = {
// // // //   padding: "30px",
// // // //   maxWidth: "700px",
// // // //   margin: "40px auto",
// // // //   background: "#fff",
// // // //   borderRadius: "10px",
// // // //   boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
// // // // };

// // // // const titleStyle = {
// // // //   textAlign: "center",
// // // //   marginBottom: "20px",
// // // //   color: "#2c3e50",
// // // // };

// // // // const formStyle = {
// // // //   display: "flex",
// // // //   flexDirection: "column",
// // // // };

// // // // const labelStyle = {
// // // //   marginTop: "10px",
// // // //   marginBottom: "5px",
// // // //   fontWeight: "bold",
// // // //   color: "#444",
// // // // };

// // // // const inputStyle = {
// // // //   width: "100%",
// // // //   padding: "12px",
// // // //   border: "1px solid #ccc",
// // // //   borderRadius: "6px",
// // // //   fontSize: "14px",
// // // // };

// // // // const textareaStyle = {
// // // //   ...inputStyle,
// // // //   minHeight: "100px",
// // // // };

// // // // const btnStyle = {
// // // //   marginTop: "20px",
// // // //   padding: "12px",
// // // //   background: "#2c3e50",
// // // //   color: "#fff",
// // // //   fontSize: "16px",
// // // //   fontWeight: "bold",
// // // //   border: "none",
// // // //   borderRadius: "6px",
// // // //   cursor: "pointer",
// // // // };

















// // // import React, { useState } from "react";

// // // export default function PostJob() {
// // //   const [form, setForm] = useState({
// // //     title: "",
// // //     companyName: "",
// // //     companyWebsite: "",
// // //     location: "",
// // //     salary: "",
// // //     jobType: "Full-time",
// // //     description: "",
// // //     requirements: "",
// // //     deadline: "",
// // //   });

// // //   const handleChange = (e) => {
// // //     setForm({ ...form, [e.target.name]: e.target.value });
// // //   };

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();

// // //     const user = JSON.parse(localStorage.getItem("user"));
// // //     if (!user || !user.email) {
// // //       alert("User not logged in properly.");
// // //       return;
// // //     }

// // //     const API_URL = "http://localhost:5000/api/jobs";

// // //     try {
// // //       const res = await fetch(API_URL, {
// // //         method: "POST",
// // //         headers: {
// // //           "Content-Type": "application/json",
// // //         },
// // //         // ✅ Send postedBy as the employer's email
// // //         body: JSON.stringify({ ...form, postedBy: user.email }),
// // //       });

// // //       if (!res.ok) {
// // //         const errText = await res.text();
// // //         alert("Error posting job: " + errText);
// // //         console.error("Error response:", errText);
// // //         return;
// // //       }

// // //       const data = await res.json();
// // //       console.log("Job posted successfully:", data);
// // //       alert("Job posted successfully!");

// // //       setForm({
// // //         title: "",
// // //         companyName: "",
// // //         companyWebsite: "",
// // //         location: "",
// // //         salary: "",
// // //         jobType: "Full-time",
// // //         description: "",
// // //         requirements: "",
// // //         deadline: "",
// // //       });
// // //     } catch (err) {
// // //       console.error("Fetch error:", err);
// // //       alert("Error posting job. Check console.");
// // //     }
// // //   };

// // //   return (
// // //     <div style={containerStyle}>
// // //       <h2 style={titleStyle}>Post a Job</h2>
// // //       <form onSubmit={handleSubmit} style={formStyle}>
// // //         <label style={labelStyle}>Job Title</label>
// // //         <input
// // //           type="text"
// // //           name="title"
// // //           value={form.title}
// // //           onChange={handleChange}
// // //           required
// // //           style={inputStyle}
// // //         />

// // //         <label style={labelStyle}>Company Name</label>
// // //         <input
// // //           type="text"
// // //           name="companyName"
// // //           value={form.companyName}
// // //           onChange={handleChange}
// // //           required
// // //           style={inputStyle}
// // //         />

// // //         <label style={labelStyle}>Company Website</label>
// // //         <input
// // //           type="text"
// // //           name="companyWebsite"
// // //           value={form.companyWebsite}
// // //           onChange={handleChange}
// // //           style={inputStyle}
// // //         />

// // //         <label style={labelStyle}>Location</label>
// // //         <input
// // //           type="text"
// // //           name="location"
// // //           value={form.location}
// // //           onChange={handleChange}
// // //           required
// // //           style={inputStyle}
// // //         />

// // //         <label style={labelStyle}>Salary</label>
// // //         <input
// // //           type="text"
// // //           name="salary"
// // //           value={form.salary}
// // //           onChange={handleChange}
// // //           style={inputStyle}
// // //         />

// // //         <label style={labelStyle}>Job Type</label>
// // //         <select
// // //           name="jobType"
// // //           value={form.jobType}
// // //           onChange={handleChange}
// // //           style={inputStyle}
// // //         >
// // //           <option value="Full-time">Full-time</option>
// // //           <option value="Part-time">Part-time</option>
// // //           <option value="Internship">Internship</option>
// // //         </select>

// // //         <label style={labelStyle}>Job Description</label>
// // //         <textarea
// // //           name="description"
// // //           value={form.description}
// // //           onChange={handleChange}
// // //           required
// // //           style={textareaStyle}
// // //         />

// // //         <label style={labelStyle}>Requirements</label>
// // //         <textarea
// // //           name="requirements"
// // //           value={form.requirements}
// // //           onChange={handleChange}
// // //           required
// // //           style={textareaStyle}
// // //         />

// // //         <label style={labelStyle}>Application Deadline</label>
// // //         <input
// // //           type="date"
// // //           name="deadline"
// // //           value={form.deadline}
// // //           onChange={handleChange}
// // //           required
// // //           style={inputStyle}
// // //         />

// // //         <button type="submit" style={btnStyle}>
// // //           Post Job
// // //         </button>
// // //       </form>
// // //     </div>
// // //   );
// // // }

// // // // ✅ Styles
// // // const containerStyle = {
// // //   padding: "30px",
// // //   maxWidth: "700px",
// // //   margin: "40px auto",
// // //   background: "#fff",
// // //   borderRadius: "10px",
// // //   boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
// // // };

// // // const titleStyle = {
// // //   textAlign: "center",
// // //   marginBottom: "20px",
// // //   color: "#2c3e50",
// // // };

// // // const formStyle = {
// // //   display: "flex",
// // //   flexDirection: "column",
// // // };

// // // const labelStyle = {
// // //   marginTop: "10px",
// // //   marginBottom: "5px",
// // //   fontWeight: "bold",
// // //   color: "#444",
// // // };

// // // const inputStyle = {
// // //   width: "100%",
// // //   padding: "12px",
// // //   border: "1px solid #ccc",
// // //   borderRadius: "6px",
// // //   fontSize: "14px",
// // // };

// // // const textareaStyle = {
// // //   ...inputStyle,
// // //   minHeight: "100px",
// // // };

// // // const btnStyle = {
// // //   marginTop: "20px",
// // //   padding: "12px",
// // //   background: "#2c3e50",
// // //   color: "#fff",
// // //   fontSize: "16px",
// // //   fontWeight: "bold",
// // //   border: "none",
// // //   borderRadius: "6px",
// // //   cursor: "pointer",
// // // };




// // import React, { useState } from "react";

// // export default function PostJob() {
// //   const [form, setForm] = useState({
// //     title: "",
// //     companyName: "",
// //     companyWebsite: "",
// //     location: "",
// //     salary: "",
// //     jobType: "Full-time",
// //     description: "",
// //     requirements: "",
// //     deadline: "",
// //   });

// //   const handleChange = (e) => {
// //     setForm({ ...form, [e.target.name]: e.target.value });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     const user = JSON.parse(localStorage.getItem("user"));
// //     if (!user || !user.email) {
// //       alert("User not logged in properly.");
// //       return;
// //     }

// //     const API_URL = "http://localhost:5000/api/jobs";

// //     try {
// //       const res = await fetch(API_URL, {
// //         method: "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //         },
// //         // ✅ Use postedBy consistently
// //         body: JSON.stringify({ ...form, postedBy: user.email }),
// //       });

// //       if (!res.ok) {
// //         const errText = await res.text();
// //         alert("Error posting job: " + errText);
// //         console.error("Error response:", errText);
// //         return;
// //       }

// //       const data = await res.json();
// //       console.log("Job posted successfully:", data);
// //       alert("Job posted successfully!");

// //       setForm({
// //         title: "",
// //         companyName: "",
// //         companyWebsite: "",
// //         location: "",
// //         salary: "",
// //         jobType: "Full-time",
// //         description: "",
// //         requirements: "",
// //         deadline: "",
// //       });
// //     } catch (err) {
// //       console.error("Fetch error:", err);
// //       alert("Error posting job. Check console.");
// //     }
// //   };

// //   return (
// //     <div style={containerStyle}>
// //       <h2 style={titleStyle}>Post a Job</h2>
// //       <form onSubmit={handleSubmit} style={formStyle}>
// //         <label style={labelStyle}>Job Title</label>
// //         <input
// //           type="text"
// //           name="title"
// //           value={form.title}
// //           onChange={handleChange}
// //           required
// //           style={inputStyle}
// //         />

// //         <label style={labelStyle}>Company Name</label>
// //         <input
// //           type="text"
// //           name="companyName"
// //           value={form.companyName}
// //           onChange={handleChange}
// //           required
// //           style={inputStyle}
// //         />

// //         <label style={labelStyle}>Company Website</label>
// //         <input
// //           type="text"
// //           name="companyWebsite"
// //           value={form.companyWebsite}
// //           onChange={handleChange}
// //           style={inputStyle}
// //         />

// //         <label style={labelStyle}>Location</label>
// //         <input
// //           type="text"
// //           name="location"
// //           value={form.location}
// //           onChange={handleChange}
// //           required
// //           style={inputStyle}
// //         />

// //         <label style={labelStyle}>Salary</label>
// //         <input
// //           type="text"
// //           name="salary"
// //           value={form.salary}
// //           onChange={handleChange}
// //           style={inputStyle}
// //         />

// //         <label style={labelStyle}>Job Type</label>
// //         <select
// //           name="jobType"
// //           value={form.jobType}
// //           onChange={handleChange}
// //           style={inputStyle}
// //         >
// //           <option value="Full-time">Full-time</option>
// //           <option value="Part-time">Part-time</option>
// //           <option value="Internship">Internship</option>
// //         </select>

// //         <label style={labelStyle}>Job Description</label>
// //         <textarea
// //           name="description"
// //           value={form.description}
// //           onChange={handleChange}
// //           required
// //           style={textareaStyle}
// //         />

// //         <label style={labelStyle}>Requirements</label>
// //         <textarea
// //           name="requirements"
// //           value={form.requirements}
// //           onChange={handleChange}
// //           required
// //           style={textareaStyle}
// //         />

// //         <label style={labelStyle}>Application Deadline</label>
// //         <input
// //           type="date"
// //           name="deadline"
// //           value={form.deadline}
// //           onChange={handleChange}
// //           required
// //           style={inputStyle}
// //         />

// //         <button type="submit" style={btnStyle}>
// //           Post Job
// //         </button>
// //       </form>
// //     </div>
// //   );
// // }

// // // ✅ Styles
// // const containerStyle = {
// //   padding: "30px",
// //   maxWidth: "700px",
// //   margin: "40px auto",
// //   background: "#fff",
// //   borderRadius: "10px",
// //   boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
// // };

// // const titleStyle = {
// //   textAlign: "center",
// //   marginBottom: "20px",
// //   color: "#2c3e50",
// // };

// // const formStyle = {
// //   display: "flex",
// //   flexDirection: "column",
// // };

// // const labelStyle = {
// //   marginTop: "10px",
// //   marginBottom: "5px",
// //   fontWeight: "bold",
// //   color: "#444",
// // };

// // const inputStyle = {
// //   width: "100%",
// //   padding: "12px",
// //   border: "1px solid #ccc",
// //   borderRadius: "6px",
// //   fontSize: "14px",
// // };

// // const textareaStyle = {
// //   ...inputStyle,
// //   minHeight: "100px",
// // };

// // const btnStyle = {
// //   marginTop: "20px",
// //   padding: "12px",
// //   background: "#2c3e50",
// //   color: "#fff",
// //   fontSize: "16px",
// //   fontWeight: "bold",
// //   border: "none",
// //   borderRadius: "6px",
// //   cursor: "pointer",
// // };













// import React, { useState } from "react";

// export default function PostJob() {
//   const [form, setForm] = useState({
//     title: "",
//     companyName: "",
//     companyWebsite: "",
//     location: "",
//     salary: "",
//     jobType: "Full-time",
//     description: "",
//     requirements: "",
//     deadline: "",
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const user = JSON.parse(localStorage.getItem("user"));
//     if (!user || !user.email) {
//       alert("User not logged in properly.");
//       return;
//     }

//     const API_URL = "http://localhost:5000/api/jobs";

//     try {
//       const res = await fetch(API_URL, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         // ✅ Save with postedBy
//         body: JSON.stringify({ ...form, postedBy: user.email }),
//       });

//       if (!res.ok) {
//         const errText = await res.text();
//         alert("Error posting job: " + errText);
//         console.error("Error response:", errText);
//         return;
//       }

//       const data = await res.json();
//       console.log("✅ Job posted successfully:", data);
//       alert("Job posted successfully!");

//       setForm({
//         title: "",
//         companyName: "",
//         companyWebsite: "",
//         location: "",
//         salary: "",
//         jobType: "Full-time",
//         description: "",
//         requirements: "",
//         deadline: "",
//       });
//     } catch (err) {
//       console.error("❌ Fetch error:", err);
//       alert("Error posting job. Check console.");
//     }
//   };

//   return (
//     <div style={containerStyle}>
//       <h2 style={titleStyle}>Post a Job</h2>
//       <form onSubmit={handleSubmit} style={formStyle}>
//         <label style={labelStyle}>Job Title</label>
//         <input type="text" name="title" value={form.title} onChange={handleChange} required style={inputStyle} />

//         <label style={labelStyle}>Company Name</label>
//         <input type="text" name="companyName" value={form.companyName} onChange={handleChange} required style={inputStyle} />

//         <label style={labelStyle}>Company Website</label>
//         <input type="text" name="companyWebsite" value={form.companyWebsite} onChange={handleChange} style={inputStyle} />

//         <label style={labelStyle}>Location</label>
//         <input type="text" name="location" value={form.location} onChange={handleChange} required style={inputStyle} />

//         <label style={labelStyle}>Salary</label>
//         <input type="text" name="salary" value={form.salary} onChange={handleChange} style={inputStyle} />

//         <label style={labelStyle}>Job Type</label>
//         <select name="jobType" value={form.jobType} onChange={handleChange} style={inputStyle}>
//           <option value="Full-time">Full-time</option>
//           <option value="Part-time">Part-time</option>
//           <option value="Internship">Internship</option>
//         </select>

//         <label style={labelStyle}>Job Description</label>
//         <textarea name="description" value={form.description} onChange={handleChange} required style={textareaStyle} />

//         <label style={labelStyle}>Requirements</label>
//         <textarea name="requirements" value={form.requirements} onChange={handleChange} required style={textareaStyle} />

//         <label style={labelStyle}>Application Deadline</label>
//         <input type="date" name="deadline" value={form.deadline} onChange={handleChange} required style={inputStyle} />

//         <button type="submit" style={btnStyle}>Post Job</button>
//       </form>
//     </div>
//   );
// }

// // Styles
// const containerStyle = {
//   padding: "30px",
//   maxWidth: "700px",
//   margin: "40px auto",
//   background: "#fff",
//   borderRadius: "10px",
//   boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
// };
// const titleStyle = { textAlign: "center", marginBottom: "20px", color: "#2c3e50" };
// const formStyle = { display: "flex", flexDirection: "column" };
// const labelStyle = { marginTop: "10px", marginBottom: "5px", fontWeight: "bold", color: "#444" };
// const inputStyle = { width: "100%", padding: "12px", border: "1px solid #ccc", borderRadius: "6px", fontSize: "14px" };
// const textareaStyle = { ...inputStyle, minHeight: "100px" };
// const btnStyle = { marginTop: "20px", padding: "12px", background: "#2c3e50", color: "#fff", fontSize: "16px", fontWeight: "bold", border: "none", borderRadius: "6px", cursor: "pointer" };












//not working

// import React, { useState } from "react";

// export default function PostJob() {
//   const [form, setForm] = useState({
//     title: "",
//     companyName: "",
//     companyWebsite: "",
//     location: "",
//     salary: "",
//     jobType: "Full-time",
//     description: "",
//     requirements: "",
//     deadline: "",
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const user = JSON.parse(localStorage.getItem("user"));
//     if (!user || !user.email) {
//       alert("⚠️ User not logged in properly.");
//       return;
//     }

//     const API_URL = "http://localhost:5000/api/jobs";

//     try {
//       const res = await fetch(API_URL, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         // ✅ Save with postedBy (important for Employer Dashboard)
//         body: JSON.stringify({ ...form, postedBy: user.email }),
//       });

//       if (!res.ok) {
//         const errText = await res.text();
//         alert("❌ Error posting job: " + errText);
//         console.error("Error response:", errText);
//         return;
//       }

//       const data = await res.json();
//       console.log("✅ Job posted successfully:", data);
//       alert("Job posted successfully!");

//       // Reset form after success
//       setForm({
//         title: "",
//         companyName: "",
//         companyWebsite: "",
//         location: "",
//         salary: "",
//         jobType: "Full-time",
//         description: "",
//         requirements: "",
//         deadline: "",
//       });
//     } catch (err) {
//       console.error("❌ Fetch error:", err);
//       alert("❌ Error posting job. Check console.");
//     }
//   };

//   return (
//     <div style={containerStyle}>
//       <h2 style={titleStyle}>Post a Job</h2>
//       <form onSubmit={handleSubmit} style={formStyle}>
//         <label style={labelStyle}>Job Title</label>
//         <input
//           type="text"
//           name="title"
//           value={form.title}
//           onChange={handleChange}
//           required
//           style={inputStyle}
//         />

//         <label style={labelStyle}>Company Name</label>
//         <input
//           type="text"
//           name="companyName"
//           value={form.companyName}
//           onChange={handleChange}
//           required
//           style={inputStyle}
//         />

//         <label style={labelStyle}>Company Website</label>
//         <input
//           type="text"
//           name="companyWebsite"
//           value={form.companyWebsite}
//           onChange={handleChange}
//           style={inputStyle}
//         />

//         <label style={labelStyle}>Location</label>
//         <input
//           type="text"
//           name="location"
//           value={form.location}
//           onChange={handleChange}
//           required
//           style={inputStyle}
//         />

//         <label style={labelStyle}>Salary</label>
//         <input
//           type="text"
//           name="salary"
//           value={form.salary}
//           onChange={handleChange}
//           style={inputStyle}
//         />

//         <label style={labelStyle}>Job Type</label>
//         <select
//           name="jobType"
//           value={form.jobType}
//           onChange={handleChange}
//           style={inputStyle}
//         >
//           <option value="Full-time">Full-time</option>
//           <option value="Part-time">Part-time</option>
//           <option value="Internship">Internship</option>
//         </select>

//         <label style={labelStyle}>Job Description</label>
//         <textarea
//           name="description"
//           value={form.description}
//           onChange={handleChange}
//           required
//           style={textareaStyle}
//         />

//         <label style={labelStyle}>Requirements</label>
//         <textarea
//           name="requirements"
//           value={form.requirements}
//           onChange={handleChange}
//           required
//           style={textareaStyle}
//         />

//         <label style={labelStyle}>Application Deadline</label>
//         <input
//           type="date"
//           name="deadline"
//           value={form.deadline}
//           onChange={handleChange}
//           required
//           style={inputStyle}
//         />

//         <button type="submit" style={btnStyle}>
//           Post Job
//         </button>
//       </form>
//     </div>
//   );
// }

// // Styles
// const containerStyle = {
//   padding: "30px",
//   maxWidth: "700px",
//   margin: "40px auto",
//   background: "#fff",
//   borderRadius: "10px",
//   boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
// };
// const titleStyle = {
//   textAlign: "center",
//   marginBottom: "20px",
//   color: "#2c3e50",
// };
// const formStyle = { display: "flex", flexDirection: "column" };
// const labelStyle = {
//   marginTop: "10px",
//   marginBottom: "5px",
//   fontWeight: "bold",
//   color: "#444",
// };
// const inputStyle = {
//   width: "100%",
//   padding: "12px",
//   border: "1px solid #ccc",
//   borderRadius: "6px",
//   fontSize: "14px",
// };
// const textareaStyle = { ...inputStyle, minHeight: "100px" };
// const btnStyle = {
//   marginTop: "20px",
//   padding: "12px",
//   background: "#2c3e50",
//   color: "#fff",
//   fontSize: "16px",
//   fontWeight: "bold",
//   border: "none",
//   borderRadius: "6px",
//   cursor: "pointer",
// };



import React, { useState } from "react";

export default function PostJob() {
  const [form, setForm] = useState({
    title: "",
    companyName: "",
    companyWebsite: "",
    location: "",
    salary: "",
    jobType: "Full-time",
    description: "",
    requirements: "",   // textarea text
    deadline: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user.email) {
      alert("⚠️ User not logged in properly.");
      return;
    }

    // 🔽 convert textarea to string array (split by newlines, commas, or semicolons)
    const requirementsArray = (form.requirements || "")
      .split(/[\n,;]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      ...form,
      companyWebsite: form.companyWebsite?.trim() || undefined,
      requirements: requirementsArray,            // <-- matches schema [String]
      postedBy: user.email,                      // important for Employer dashboard
    };

    const API_URL = "http://localhost:5000/api/jobs";

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errText = await res.text();
        alert("❌ Error posting job: " + errText);
        console.error("Error response:", errText);
        return;
      }

      const data = await res.json();
      console.log("✅ Job posted successfully:", data);
      alert("Job posted successfully!");

      // reset form
      setForm({
        title: "",
        companyName: "",
        companyWebsite: "",
        location: "",
        salary: "",
        jobType: "Full-time",
        description: "",
        requirements: "",
        deadline: "",
      });
    } catch (err) {
      console.error("❌ Fetch error:", err);
      alert("❌ Error posting job. Check console.");
    }
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Post a Job</h2>
      <form onSubmit={handleSubmit} style={formStyle}>
        <label style={labelStyle}>Job Title</label>
        <input type="text" name="title" value={form.title} onChange={handleChange} required style={inputStyle} />

        <label style={labelStyle}>Company Name</label>
        <input type="text" name="companyName" value={form.companyName} onChange={handleChange} required style={inputStyle} />

        <label style={labelStyle}>Company Website</label>
        <input type="text" name="companyWebsite" value={form.companyWebsite} onChange={handleChange} style={inputStyle} />

        <label style={labelStyle}>Location</label>
        <input type="text" name="location" value={form.location} onChange={handleChange} required style={inputStyle} />

        <label style={labelStyle}>Salary</label>
        <input type="text" name="salary" value={form.salary} onChange={handleChange} style={inputStyle} />

        <label style={labelStyle}>Job Type</label>
        <select name="jobType" value={form.jobType} onChange={handleChange} style={inputStyle}>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Internship">Internship</option>
        </select>

        <label style={labelStyle}>Job Description</label>
        <textarea name="description" value={form.description} onChange={handleChange} required style={textareaStyle} />

        <label style={labelStyle}>Requirements</label>
        <textarea
          name="requirements"
          value={form.requirements}
          onChange={handleChange}
          placeholder="One per line or comma-separated"
          required
          style={textareaStyle}
        />

        <label style={labelStyle}>Application Deadline</label>
        <input type="date" name="deadline" value={form.deadline} onChange={handleChange} required style={inputStyle} />

        <button type="submit" style={btnStyle}>Post Job</button>
      </form>
    </div>
  );
}

// Styles (unchanged)
const containerStyle = { padding: "30px", maxWidth: "700px", margin: "40px auto", background: "#fff", borderRadius: "10px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" };
const titleStyle = { textAlign: "center", marginBottom: "20px", color: "#2c3e50" };
const formStyle = { display: "flex", flexDirection: "column" };
const labelStyle = { marginTop: "10px", marginBottom: "5px", fontWeight: "bold", color: "#444" };
const inputStyle = { width: "100%", padding: "12px", border: "1px solid #ccc", borderRadius: "6px", fontSize: "14px" };
const textareaStyle = { ...inputStyle, minHeight: "100px" };
const btnStyle = { marginTop: "20px", padding: "12px", background: "#2c3e50", color: "#fff", fontSize: "16px", fontWeight: "bold", border: "none", borderRadius: "6px", cursor: "pointer" };
