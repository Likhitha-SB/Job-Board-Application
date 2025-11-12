// // // // // // // // // // // // // import React, { useEffect, useState } from "react";

// // // // // // // // // // // // // export default function SeekerDashboard() {
// // // // // // // // // // // // //   const user = JSON.parse(localStorage.getItem("user"));
// // // // // // // // // // // // //   const [jobs, setJobs] = useState([]);
// // // // // // // // // // // // //   const [applications, setApplications] = useState([]);
// // // // // // // // // // // // //   const [savedJobs, setSavedJobs] = useState([]);
// // // // // // // // // // // // //   const [activeTab, setActiveTab] = useState("jobs");
// // // // // // // // // // // // //   const [searchTerm, setSearchTerm] = useState("");

// // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // //     setJobs(JSON.parse(localStorage.getItem("jobs")) || []);
// // // // // // // // // // // // //     setApplications(JSON.parse(localStorage.getItem("applications")) || []);
// // // // // // // // // // // // //     setSavedJobs(JSON.parse(localStorage.getItem("savedJobs")) || []);
// // // // // // // // // // // // //   }, []);

// // // // // // // // // // // // //   const applyForJob = (jobId) => {
// // // // // // // // // // // // //     const newApp = { jobId, seekerEmail: user.email, status: "Pending" };
// // // // // // // // // // // // //     const updatedApps = [...applications, newApp];
// // // // // // // // // // // // //     setApplications(updatedApps);
// // // // // // // // // // // // //     localStorage.setItem("applications", JSON.stringify(updatedApps));
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const saveJob = (job) => {
// // // // // // // // // // // // //     if (savedJobs.find((saved) => saved.id === job.id)) return;
// // // // // // // // // // // // //     const updated = [...savedJobs, job];
// // // // // // // // // // // // //     setSavedJobs(updated);
// // // // // // // // // // // // //     localStorage.setItem("savedJobs", JSON.stringify(updated));
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const withdrawApplication = (jobId) => {
// // // // // // // // // // // // //     const updatedApps = applications.filter(
// // // // // // // // // // // // //       (app) => !(app.jobId === jobId && app.seekerEmail === user.email)
// // // // // // // // // // // // //     );
// // // // // // // // // // // // //     setApplications(updatedApps);
// // // // // // // // // // // // //     localStorage.setItem("applications", JSON.stringify(updatedApps));
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const removeSavedJob = (id) => {
// // // // // // // // // // // // //     const updated = savedJobs.filter((job) => job.id !== id);
// // // // // // // // // // // // //     setSavedJobs(updated);
// // // // // // // // // // // // //     localStorage.setItem("savedJobs", JSON.stringify(updated));
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const renderCompanyWebsite = (url) => {
// // // // // // // // // // // // //     if (!url) return "No website provided";
// // // // // // // // // // // // //     return (
// // // // // // // // // // // // //       <a
// // // // // // // // // // // // //         href={url.startsWith("http") ? url : `https://${url}`}
// // // // // // // // // // // // //         target="_blank"
// // // // // // // // // // // // //         rel="noopener noreferrer"
// // // // // // // // // // // // //         style={{ color: "#3498db", textDecoration: "underline" }}
// // // // // // // // // // // // //       >
// // // // // // // // // // // // //         {url}
// // // // // // // // // // // // //       </a>
// // // // // // // // // // // // //     );
// // // // // // // // // // // // //   };

// // // // // // // // // // // // //   const filteredJobs = jobs.filter(
// // // // // // // // // // // // //     (job) =>
// // // // // // // // // // // // //       job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // // // // // // // // // //       job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // // // // // // // // // //       job.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // // // // // // // // // //       job.jobType.toLowerCase().includes(searchTerm.toLowerCase())
// // // // // // // // // // // // //   );

// // // // // // // // // // // // //   return (
// // // // // // // // // // // // //     <div style={{ maxWidth: "900px", margin: "0 auto", padding: "20px" }}>
// // // // // // // // // // // // //       <h2 style={{ textAlign: "center", marginBottom: "20px" }}>🎯 Job Seeker Dashboard</h2>

// // // // // // // // // // // // //       {/* Tabs */}
// // // // // // // // // // // // //       <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
// // // // // // // // // // // // //         <button
// // // // // // // // // // // // //           onClick={() => setActiveTab("jobs")}
// // // // // // // // // // // // //           style={{
// // // // // // // // // // // // //             padding: "10px 20px",
// // // // // // // // // // // // //             marginRight: "10px",
// // // // // // // // // // // // //             border: "none",
// // // // // // // // // // // // //             borderRadius: "6px",
// // // // // // // // // // // // //             background: activeTab === "jobs" ? "#3498db" : "#ecf0f1",
// // // // // // // // // // // // //             color: activeTab === "jobs" ? "white" : "black",
// // // // // // // // // // // // //             cursor: "pointer",
// // // // // // // // // // // // //           }}
// // // // // // // // // // // // //         >
// // // // // // // // // // // // //           🏢 Available Jobs
// // // // // // // // // // // // //         </button>
// // // // // // // // // // // // //         <button
// // // // // // // // // // // // //           onClick={() => setActiveTab("applications")}
// // // // // // // // // // // // //           style={{
// // // // // // // // // // // // //             padding: "10px 20px",
// // // // // // // // // // // // //             marginRight: "10px",
// // // // // // // // // // // // //             border: "none",
// // // // // // // // // // // // //             borderRadius: "6px",
// // // // // // // // // // // // //             background: activeTab === "applications" ? "#3498db" : "#ecf0f1",
// // // // // // // // // // // // //             color: activeTab === "applications" ? "white" : "black",
// // // // // // // // // // // // //             cursor: "pointer",
// // // // // // // // // // // // //           }}
// // // // // // // // // // // // //         >
// // // // // // // // // // // // //           📑 My Applications
// // // // // // // // // // // // //         </button>
// // // // // // // // // // // // //         <button
// // // // // // // // // // // // //           onClick={() => setActiveTab("saved")}
// // // // // // // // // // // // //           style={{
// // // // // // // // // // // // //             padding: "10px 20px",
// // // // // // // // // // // // //             border: "none",
// // // // // // // // // // // // //             borderRadius: "6px",
// // // // // // // // // // // // //             background: activeTab === "saved" ? "#3498db" : "#ecf0f1",
// // // // // // // // // // // // //             color: activeTab === "saved" ? "white" : "black",
// // // // // // // // // // // // //             cursor: "pointer",
// // // // // // // // // // // // //           }}
// // // // // // // // // // // // //         >
// // // // // // // // // // // // //           💾 Saved Jobs
// // // // // // // // // // // // //         </button>
// // // // // // // // // // // // //       </div>

// // // // // // // // // // // // //       {/* 🔍 Search only in Available Jobs tab */}
// // // // // // // // // // // // //       {activeTab === "jobs" && (
// // // // // // // // // // // // //         <input
// // // // // // // // // // // // //           type="text"
// // // // // // // // // // // // //           placeholder="Search jobs..."
// // // // // // // // // // // // //           value={searchTerm}
// // // // // // // // // // // // //           onChange={(e) => setSearchTerm(e.target.value)}
// // // // // // // // // // // // //           style={{
// // // // // // // // // // // // //             width: "100%",
// // // // // // // // // // // // //             padding: "10px",
// // // // // // // // // // // // //             marginBottom: "20px",
// // // // // // // // // // // // //             borderRadius: "6px",
// // // // // // // // // // // // //             border: "1px solid #ddd",
// // // // // // // // // // // // //           }}
// // // // // // // // // // // // //         />
// // // // // // // // // // // // //       )}

// // // // // // // // // // // // //       {/* Available Jobs */}
// // // // // // // // // // // // //       {activeTab === "jobs" && (
// // // // // // // // // // // // //         <div style={{ display: "grid", gap: "20px" }}>
// // // // // // // // // // // // //           {filteredJobs.length === 0 ? (
// // // // // // // // // // // // //             <p>No jobs found.</p>
// // // // // // // // // // // // //           ) : (
// // // // // // // // // // // // //             filteredJobs.map((job) => (
// // // // // // // // // // // // //               <div
// // // // // // // // // // // // //                 key={job.id}
// // // // // // // // // // // // //                 style={{
// // // // // // // // // // // // //                   border: "1px solid #ddd",
// // // // // // // // // // // // //                   borderRadius: "10px",
// // // // // // // // // // // // //                   padding: "20px",
// // // // // // // // // // // // //                   background: "#fff",
// // // // // // // // // // // // //                   boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
// // // // // // // // // // // // //                 }}
// // // // // // // // // // // // //               >
// // // // // // // // // // // // //                 <h4>{job.title}</h4>
// // // // // // // // // // // // //                 <p>{job.description}</p>
// // // // // // // // // // // // //                 <p>📍 {job.location} | 💰 {job.salary}</p>
// // // // // // // // // // // // //                 <p>🕒 {job.jobType} | 🏢 {job.workMode}</p>
// // // // // // // // // // // // //                 <p><strong>🏢 {job.companyName}</strong></p>
// // // // // // // // // // // // //                 <p>{job.companyAbout}</p>
// // // // // // // // // // // // //                 <p>🌐 {renderCompanyWebsite(job.companyWebsite)}</p>

// // // // // // // // // // // // //                 <button
// // // // // // // // // // // // //                   onClick={() => applyForJob(job.id)}
// // // // // // // // // // // // //                   style={{
// // // // // // // // // // // // //                     padding: "6px 12px",
// // // // // // // // // // // // //                     marginRight: "10px",
// // // // // // // // // // // // //                     background: "#2ecc71",
// // // // // // // // // // // // //                     color: "white",
// // // // // // // // // // // // //                     border: "none",
// // // // // // // // // // // // //                     borderRadius: "5px",
// // // // // // // // // // // // //                   }}
// // // // // // // // // // // // //                 >
// // // // // // // // // // // // //                   Apply
// // // // // // // // // // // // //                 </button>
// // // // // // // // // // // // //                 <button
// // // // // // // // // // // // //                   onClick={() => saveJob(job)}
// // // // // // // // // // // // //                   style={{
// // // // // // // // // // // // //                     padding: "6px 12px",
// // // // // // // // // // // // //                     background: "#3498db",
// // // // // // // // // // // // //                     color: "white",
// // // // // // // // // // // // //                     border: "none",
// // // // // // // // // // // // //                     borderRadius: "5px",
// // // // // // // // // // // // //                   }}
// // // // // // // // // // // // //                 >
// // // // // // // // // // // // //                   Save Job
// // // // // // // // // // // // //                 </button>
// // // // // // // // // // // // //               </div>
// // // // // // // // // // // // //             ))
// // // // // // // // // // // // //           )}
// // // // // // // // // // // // //         </div>
// // // // // // // // // // // // //       )}

// // // // // // // // // // // // //       {/* My Applications */}
// // // // // // // // // // // // //       {activeTab === "applications" && (
// // // // // // // // // // // // //         <div style={{ display: "grid", gap: "20px" }}>
// // // // // // // // // // // // //           {applications.filter((app) => app.seekerEmail === user.email).length === 0 ? (
// // // // // // // // // // // // //             <p>You haven’t applied for any jobs yet.</p>
// // // // // // // // // // // // //           ) : (
// // // // // // // // // // // // //             applications
// // // // // // // // // // // // //               .filter((app) => app.seekerEmail === user.email)
// // // // // // // // // // // // //               .map((app, i) => {
// // // // // // // // // // // // //                 const job = jobs.find((j) => j.id === app.jobId);
// // // // // // // // // // // // //                 return (
// // // // // // // // // // // // //                   <div
// // // // // // // // // // // // //                     key={i}
// // // // // // // // // // // // //                     style={{
// // // // // // // // // // // // //                       border: "1px solid #ddd",
// // // // // // // // // // // // //                       borderRadius: "10px",
// // // // // // // // // // // // //                       padding: "20px",
// // // // // // // // // // // // //                       background: "#fff",
// // // // // // // // // // // // //                       boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
// // // // // // // // // // // // //                     }}
// // // // // // // // // // // // //                   >
// // // // // // // // // // // // //                     <h4>{job?.title || "Job Deleted"}</h4>
// // // // // // // // // // // // //                     <p>{job?.description}</p>
// // // // // // // // // // // // //                     <p>📍 {job?.location} | 💰 {job?.salary}</p>
// // // // // // // // // // // // //                     <p>🕒 {job?.jobType} | 🏢 {job?.workMode}</p>
// // // // // // // // // // // // //                     <p><strong>🏢 {job?.companyName}</strong></p>
// // // // // // // // // // // // //                     <p>{job?.companyAbout}</p>
// // // // // // // // // // // // //                     <p>🌐 {renderCompanyWebsite(job?.companyWebsite)}</p>
// // // // // // // // // // // // //                     <p>Status: <strong>{app.status}</strong></p>
// // // // // // // // // // // // //                     {app.status !== "Rejected" && (
// // // // // // // // // // // // //                       <button
// // // // // // // // // // // // //                         onClick={() => withdrawApplication(app.jobId)}
// // // // // // // // // // // // //                         style={{
// // // // // // // // // // // // //                           padding: "6px 12px",
// // // // // // // // // // // // //                           background: "#e74c3c",
// // // // // // // // // // // // //                           color: "white",
// // // // // // // // // // // // //                           border: "none",
// // // // // // // // // // // // //                           borderRadius: "5px",
// // // // // // // // // // // // //                         }}
// // // // // // // // // // // // //                       >
// // // // // // // // // // // // //                         Withdraw
// // // // // // // // // // // // //                       </button>
// // // // // // // // // // // // //                     )}
// // // // // // // // // // // // //                   </div>
// // // // // // // // // // // // //                 );
// // // // // // // // // // // // //               })
// // // // // // // // // // // // //           )}
// // // // // // // // // // // // //         </div>
// // // // // // // // // // // // //       )}

// // // // // // // // // // // // //       {/* Saved Jobs */}
// // // // // // // // // // // // //       {activeTab === "saved" && (
// // // // // // // // // // // // //         <div style={{ display: "grid", gap: "20px" }}>
// // // // // // // // // // // // //           {savedJobs.length === 0 ? (
// // // // // // // // // // // // //             <p>No saved jobs yet.</p>
// // // // // // // // // // // // //           ) : (
// // // // // // // // // // // // //             savedJobs.map((job) => (
// // // // // // // // // // // // //               <div
// // // // // // // // // // // // //                 key={job.id}
// // // // // // // // // // // // //                 style={{
// // // // // // // // // // // // //                   border: "1px solid #ddd",
// // // // // // // // // // // // //                   borderRadius: "10px",
// // // // // // // // // // // // //                   padding: "20px",
// // // // // // // // // // // // //                   background: "#fff",
// // // // // // // // // // // // //                   boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
// // // // // // // // // // // // //                 }}
// // // // // // // // // // // // //               >
// // // // // // // // // // // // //                 <h4>{job.title}</h4>
// // // // // // // // // // // // //                 <p>{job.description}</p>
// // // // // // // // // // // // //                 <p>📍 {job.location} | 💰 {job.salary}</p>
// // // // // // // // // // // // //                 <p>🕒 {job.jobType} | 🏢 {job.workMode}</p>
// // // // // // // // // // // // //                 <p><strong>🏢 {job.companyName}</strong></p>
// // // // // // // // // // // // //                 <p>{job.companyAbout}</p>
// // // // // // // // // // // // //                 <p>🌐 {renderCompanyWebsite(job.companyWebsite)}</p>

// // // // // // // // // // // // //                 <button
// // // // // // // // // // // // //                   onClick={() => removeSavedJob(job.id)}
// // // // // // // // // // // // //                   style={{
// // // // // // // // // // // // //                     padding: "6px 12px",
// // // // // // // // // // // // //                     background: "#e67e22",
// // // // // // // // // // // // //                     color: "white",
// // // // // // // // // // // // //                     border: "none",
// // // // // // // // // // // // //                     borderRadius: "5px",
// // // // // // // // // // // // //                   }}
// // // // // // // // // // // // //                 >
// // // // // // // // // // // // //                   Remove
// // // // // // // // // // // // //                 </button>
// // // // // // // // // // // // //               </div>
// // // // // // // // // // // // //             ))
// // // // // // // // // // // // //           )}
// // // // // // // // // // // // //         </div>
// // // // // // // // // // // // //       )}
// // // // // // // // // // // // //     </div>
// // // // // // // // // // // // //   );
// // // // // // // // // // // // // }

// // // // // // // // // // // // // // import React, { useEffect, useState } from "react";
// // // // // // // // // // // // // // import axios from "axios";

// // // // // // // // // // // // // // export default function SeekerDashboard() {
// // // // // // // // // // // // // //   const user = JSON.parse(localStorage.getItem("user"));
// // // // // // // // // // // // // //   const [jobs, setJobs] = useState([]);
// // // // // // // // // // // // // //   const [applications, setApplications] = useState([]);
// // // // // // // // // // // // // //   const [savedJobs, setSavedJobs] = useState([]); // still in localStorage for now
// // // // // // // // // // // // // //   const [activeTab, setActiveTab] = useState("jobs");
// // // // // // // // // // // // // //   const [searchTerm, setSearchTerm] = useState("");

// // // // // // // // // // // // // //   // ✅ Load jobs & applications from backend
// // // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // // //     axios.get("http://localhost:5000/api/jobs").then((res) => setJobs(res.data));
// // // // // // // // // // // // // //     axios
// // // // // // // // // // // // // //       .get("http://localhost:5000/api/applications", { params: { seeker: user.email } })
// // // // // // // // // // // // // //       .then((res) => setApplications(res.data));
// // // // // // // // // // // // // //     setSavedJobs(JSON.parse(localStorage.getItem("savedJobs")) || []);
// // // // // // // // // // // // // //   }, []);

// // // // // // // // // // // // // //   // ✅ Apply for a job
// // // // // // // // // // // // // //   const applyForJob = async (jobId) => {
// // // // // // // // // // // // // //     await axios.post("http://localhost:5000/api/applications", {
// // // // // // // // // // // // // //       jobId,
// // // // // // // // // // // // // //       seekerEmail: user.email,
// // // // // // // // // // // // // //       status: "Pending",
// // // // // // // // // // // // // //     });
// // // // // // // // // // // // // //     const res = await axios.get("http://localhost:5000/api/applications", {
// // // // // // // // // // // // // //       params: { seeker: user.email },
// // // // // // // // // // // // // //     });
// // // // // // // // // // // // // //     setApplications(res.data);
// // // // // // // // // // // // // //   };

// // // // // // // // // // // // // //   // ✅ Withdraw
// // // // // // // // // // // // // //   const withdrawApplication = async (appId) => {
// // // // // // // // // // // // // //     await axios.delete(`http://localhost:5000/api/applications/${appId}`);
// // // // // // // // // // // // // //     setApplications(applications.filter((a) => a._id !== appId));
// // // // // // // // // // // // // //   };

// // // // // // // // // // // // // //   // ✅ Saved jobs (local only)
// // // // // // // // // // // // // //   const saveJob = (job) => {
// // // // // // // // // // // // // //     if (savedJobs.find((saved) => saved._id === job._id)) return;
// // // // // // // // // // // // // //     const updated = [...savedJobs, job];
// // // // // // // // // // // // // //     setSavedJobs(updated);
// // // // // // // // // // // // // //     localStorage.setItem("savedJobs", JSON.stringify(updated));
// // // // // // // // // // // // // //   };

// // // // // // // // // // // // // //   const removeSavedJob = (id) => {
// // // // // // // // // // // // // //     const updated = savedJobs.filter((job) => job._id !== id);
// // // // // // // // // // // // // //     setSavedJobs(updated);
// // // // // // // // // // // // // //     localStorage.setItem("savedJobs", JSON.stringify(updated));
// // // // // // // // // // // // // //   };
// // // // // // // // // // // // // //  }

// // // // // // // // // // // // // // // import React, { useEffect, useState } from "react";
// // // // // // // // // // // // // // // import axios from "axios";

// // // // // // // // // // // // // // // export default function SeekerDashboard() {
// // // // // // // // // // // // // // //   const user = JSON.parse(localStorage.getItem("user"));
// // // // // // // // // // // // // // //   const [jobs, setJobs] = useState([]);
// // // // // // // // // // // // // // //   const [applications, setApplications] = useState([]);
// // // // // // // // // // // // // // //   const [savedJobs, setSavedJobs] = useState([]);
// // // // // // // // // // // // // // //   const [activeTab, setActiveTab] = useState("jobs");
// // // // // // // // // // // // // // //   const [searchTerm, setSearchTerm] = useState("");

// // // // // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // // // // //     axios.get("http://localhost:5000/api/jobs").then((res) => setJobs(res.data));
// // // // // // // // // // // // // // //     axios
// // // // // // // // // // // // // // //       .get("http://localhost:5000/api/applications", { params: { seeker: user.email } })
// // // // // // // // // // // // // // //       .then((res) => setApplications(res.data));
// // // // // // // // // // // // // // //     setSavedJobs(JSON.parse(localStorage.getItem("savedJobs")) || []);
// // // // // // // // // // // // // // //   }, [user.email]);

// // // // // // // // // // // // // // //   const applyForJob = async (jobId) => {
// // // // // // // // // // // // // // //     await axios.post("http://localhost:5000/api/applications", {
// // // // // // // // // // // // // // //       jobId,
// // // // // // // // // // // // // // //       seekerEmail: user.email,
// // // // // // // // // // // // // // //       status: "Pending",
// // // // // // // // // // // // // // //     });
// // // // // // // // // // // // // // //     const res = await axios.get("http://localhost:5000/api/applications", { params: { seeker: user.email } });
// // // // // // // // // // // // // // //     setApplications(res.data);
// // // // // // // // // // // // // // //   };

// // // // // // // // // // // // // // //   const withdrawApplication = async (appId) => {
// // // // // // // // // // // // // // //     await axios.delete(`http://localhost:5000/api/applications/${appId}`);
// // // // // // // // // // // // // // //     setApplications(applications.filter((a) => a._id !== appId));
// // // // // // // // // // // // // // //   };

// // // // // // // // // // // // // // //   const saveJob = (job) => {
// // // // // // // // // // // // // // //     if (savedJobs.find((s) => s._id === job._id)) return;
// // // // // // // // // // // // // // //     const updated = [...savedJobs, job];
// // // // // // // // // // // // // // //     setSavedJobs(updated);
// // // // // // // // // // // // // // //     localStorage.setItem("savedJobs", JSON.stringify(updated));
// // // // // // // // // // // // // // //   };

// // // // // // // // // // // // // // //   const removeSavedJob = (id) => {
// // // // // // // // // // // // // // //     const updated = savedJobs.filter((job) => job._id !== id);
// // // // // // // // // // // // // // //     setSavedJobs(updated);
// // // // // // // // // // // // // // //     localStorage.setItem("savedJobs", JSON.stringify(updated));
// // // // // // // // // // // // // // //   };

// // // // // // // // // // // // // // //   return (
// // // // // // // // // // // // // // //     <div>
// // // // // // // // // // // // // // //       <h2>🎯 Seeker Dashboard</h2>
// // // // // // // // // // // // // // //       <div>
// // // // // // // // // // // // // // //         <button onClick={() => setActiveTab("jobs")}>Jobs</button>
// // // // // // // // // // // // // // //         <button onClick={() => setActiveTab("applications")}>My Applications</button>
// // // // // // // // // // // // // // //         <button onClick={() => setActiveTab("saved")}>Saved</button>
// // // // // // // // // // // // // // //       </div>

// // // // // // // // // // // // // // //       {activeTab === "jobs" && (
// // // // // // // // // // // // // // //         <div>
// // // // // // // // // // // // // // //           {jobs.map((job) => (
// // // // // // // // // // // // // // //             <div key={job._id}>
// // // // // // // // // // // // // // //               <h3>{job.title}</h3>
// // // // // // // // // // // // // // //               <button onClick={() => applyForJob(job._id)}>Apply</button>
// // // // // // // // // // // // // // //               <button onClick={() => saveJob(job)}>Save</button>
// // // // // // // // // // // // // // //             </div>
// // // // // // // // // // // // // // //           ))}
// // // // // // // // // // // // // // //         </div>
// // // // // // // // // // // // // // //       )}

// // // // // // // // // // // // // // //       {activeTab === "applications" && (
// // // // // // // // // // // // // // //         <div>
// // // // // // // // // // // // // // //           {applications.map((a) => (
// // // // // // // // // // // // // // //             <div key={a._id}>
// // // // // // // // // // // // // // //               <h3>{a.jobId?.title}</h3>
// // // // // // // // // // // // // // //               <p>Status: {a.status}</p>
// // // // // // // // // // // // // // //               <button onClick={() => withdrawApplication(a._id)}>Withdraw</button>
// // // // // // // // // // // // // // //             </div>
// // // // // // // // // // // // // // //           ))}
// // // // // // // // // // // // // // //         </div>
// // // // // // // // // // // // // // //       )}

// // // // // // // // // // // // // // //       {activeTab === "saved" && (
// // // // // // // // // // // // // // //         <div>
// // // // // // // // // // // // // // //           {savedJobs.map((job) => (
// // // // // // // // // // // // // // //             <div key={job._id}>
// // // // // // // // // // // // // // //               <h3>{job.title}</h3>
// // // // // // // // // // // // // // //               <button onClick={() => removeSavedJob(job._id)}>Remove</button>
// // // // // // // // // // // // // // //             </div>
// // // // // // // // // // // // // // //           ))}
// // // // // // // // // // // // // // //         </div>
// // // // // // // // // // // // // // //       )}
// // // // // // // // // // // // // // //     </div>
// // // // // // // // // // // // // // //   );
// // // // // // // // // // // // // // // }



// // // // // // // // // // // // import React, { useEffect, useState } from "react";

// // // // // // // // // // // // const SeekerDashboard = () => {
// // // // // // // // // // // //   const user = JSON.parse(localStorage.getItem("user"));
// // // // // // // // // // // //   const [jobs, setJobs] = useState([]);
// // // // // // // // // // // //   const [applications, setApplications] = useState([]);
// // // // // // // // // // // //   const [search, setSearch] = useState("");

// // // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // // //     const storedJobs = JSON.parse(localStorage.getItem("jobs")) || [];
// // // // // // // // // // // //     const storedApps = JSON.parse(localStorage.getItem("applications")) || [];
// // // // // // // // // // // //     setJobs(storedJobs);
// // // // // // // // // // // //     setApplications(storedApps.filter(app => app.seekerEmail === user.email));
// // // // // // // // // // // //   }, [user.email]);

// // // // // // // // // // // //   const handleApply = (jobId) => {
// // // // // // // // // // // //     const newApp = { seekerEmail: user.email, jobId, appliedAt: new Date() };
// // // // // // // // // // // //     const updatedApps = [...applications, newApp];
// // // // // // // // // // // //     setApplications(updatedApps);

// // // // // // // // // // // //     localStorage.setItem(
// // // // // // // // // // // //       "applications",
// // // // // // // // // // // //       JSON.stringify([
// // // // // // // // // // // //         ...(JSON.parse(localStorage.getItem("applications")) || []),
// // // // // // // // // // // //         newApp,
// // // // // // // // // // // //       ])
// // // // // // // // // // // //     );
// // // // // // // // // // // //   };

// // // // // // // // // // // //   return (
// // // // // // // // // // // //     <div style={{ padding: "20px" }}>
// // // // // // // // // // // //       <h2>🙋 Welcome, {user.email}</h2>

// // // // // // // // // // // //       {/* Search Box */}
// // // // // // // // // // // //       <input
// // // // // // // // // // // //         type="text"
// // // // // // // // // // // //         placeholder="Search jobs..."
// // // // // // // // // // // //         value={search}
// // // // // // // // // // // //         onChange={(e) => setSearch(e.target.value)}
// // // // // // // // // // // //         style={{
// // // // // // // // // // // //           padding: "8px",
// // // // // // // // // // // //           margin: "10px 0",
// // // // // // // // // // // //           width: "100%",
// // // // // // // // // // // //           maxWidth: "400px",
// // // // // // // // // // // //         }}
// // // // // // // // // // // //       />

// // // // // // // // // // // //       <h3>📌 Available Jobs</h3>
// // // // // // // // // // // //       <div style={{ display: "grid", gap: "15px" }}>
// // // // // // // // // // // //         {jobs
// // // // // // // // // // // //           .filter((job) =>
// // // // // // // // // // // //             job.title.toLowerCase().includes(search.toLowerCase())
// // // // // // // // // // // //           )
// // // // // // // // // // // //           .map((job) => (
// // // // // // // // // // // //             <div
// // // // // // // // // // // //               key={job.id}
// // // // // // // // // // // //               style={{
// // // // // // // // // // // //                 border: "1px solid #ccc",
// // // // // // // // // // // //                 padding: "15px",
// // // // // // // // // // // //                 borderRadius: "8px",
// // // // // // // // // // // //                 background: "#f9f9f9",
// // // // // // // // // // // //               }}
// // // // // // // // // // // //             >
// // // // // // // // // // // //               <h4>{job.title}</h4>
// // // // // // // // // // // //               <p>{job.description}</p>
// // // // // // // // // // // //               <p>
// // // // // // // // // // // //                 📍 {job.location} | 💰 {job.salary}
// // // // // // // // // // // //               </p>
// // // // // // // // // // // //               <button
// // // // // // // // // // // //                 onClick={() => handleApply(job.id)}
// // // // // // // // // // // //                 disabled={applications.some((a) => a.jobId === job.id)}
// // // // // // // // // // // //                 style={{
// // // // // // // // // // // //                   padding: "6px 12px",
// // // // // // // // // // // //                   background: "#0d6efd",
// // // // // // // // // // // //                   color: "white",
// // // // // // // // // // // //                   border: "none",
// // // // // // // // // // // //                   borderRadius: "5px",
// // // // // // // // // // // //                   cursor: "pointer",
// // // // // // // // // // // //                 }}
// // // // // // // // // // // //               >
// // // // // // // // // // // //                 {applications.some((a) => a.jobId === job.id)
// // // // // // // // // // // //                   ? "✅ Applied"
// // // // // // // // // // // //                   : "Apply"}
// // // // // // // // // // // //               </button>
// // // // // // // // // // // //             </div>
// // // // // // // // // // // //           ))}
// // // // // // // // // // // //       </div>

// // // // // // // // // // // //       <h3 style={{ marginTop: "30px" }}>📂 My Applications</h3>
// // // // // // // // // // // //       {applications.length === 0 ? (
// // // // // // // // // // // //         <p>You haven’t applied to any jobs yet.</p>
// // // // // // // // // // // //       ) : (
// // // // // // // // // // // //         <ul>
// // // // // // // // // // // //           {applications.map((a, i) => (
// // // // // // // // // // // //             <li key={i}>Applied to Job ID: {a.jobId} on {new Date(a.appliedAt).toLocaleDateString()}</li>
// // // // // // // // // // // //           ))}
// // // // // // // // // // // //         </ul>
// // // // // // // // // // // //       )}
// // // // // // // // // // // //     </div>
// // // // // // // // // // // //   );
// // // // // // // // // // // // }
// // // // // // // // // // // // export default SeekerDashboard;








// // // // // // // // // // // import React, { useEffect, useState } from "react";

// // // // // // // // // // // export default function SeekerDashboard() {
// // // // // // // // // // //   const user = JSON.parse(localStorage.getItem("user"));
// // // // // // // // // // //   const [jobs, setJobs] = useState([]);
// // // // // // // // // // //   const [applications, setApplications] = useState([]);
// // // // // // // // // // //   const [savedJobs, setSavedJobs] = useState([]);
// // // // // // // // // // //   const [activeTab, setActiveTab] = useState("jobs");

// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     setJobs(JSON.parse(localStorage.getItem("jobs")) || []);
// // // // // // // // // // //     setApplications(JSON.parse(localStorage.getItem("applications")) || []);
// // // // // // // // // // //     setSavedJobs(JSON.parse(localStorage.getItem("savedJobs")) || []);
// // // // // // // // // // //   }, []);

// // // // // // // // // // //   const applyForJob = (jobId) => {
// // // // // // // // // // //     const newApp = { jobId, seekerEmail: user.email, status: "Pending" };
// // // // // // // // // // //     const updatedApps = [...applications, newApp];
// // // // // // // // // // //     setApplications(updatedApps);
// // // // // // // // // // //     localStorage.setItem("applications", JSON.stringify(updatedApps));
// // // // // // // // // // //   };

// // // // // // // // // // //   const saveJob = (job) => {
// // // // // // // // // // //     if (savedJobs.find((saved) => saved.id === job.id)) return;
// // // // // // // // // // //     const updated = [...savedJobs, job];
// // // // // // // // // // //     setSavedJobs(updated);
// // // // // // // // // // //     localStorage.setItem("savedJobs", JSON.stringify(updated));
// // // // // // // // // // //   };

// // // // // // // // // // //   const withdrawApplication = (jobId) => {
// // // // // // // // // // //     const updatedApps = applications.filter(
// // // // // // // // // // //       (app) => !(app.jobId === jobId && app.seekerEmail === user.email)
// // // // // // // // // // //     );
// // // // // // // // // // //     setApplications(updatedApps);
// // // // // // // // // // //     localStorage.setItem("applications", JSON.stringify(updatedApps));
// // // // // // // // // // //   };

// // // // // // // // // // //   const removeSavedJob = (id) => {
// // // // // // // // // // //     const updated = savedJobs.filter((job) => job.id !== id);
// // // // // // // // // // //     setSavedJobs(updated);
// // // // // // // // // // //     localStorage.setItem("savedJobs", JSON.stringify(updated));
// // // // // // // // // // //   };

// // // // // // // // // // //   const renderCompanyWebsite = (url) => {
// // // // // // // // // // //     if (!url) return "No website provided";
// // // // // // // // // // //     return (
// // // // // // // // // // //       <a
// // // // // // // // // // //         href={url.startsWith("http") ? url : `https://${url}`}
// // // // // // // // // // //         target="_blank"
// // // // // // // // // // //         rel="noopener noreferrer"
// // // // // // // // // // //         style={{ color: "#3498db", textDecoration: "underline" }}
// // // // // // // // // // //       >
// // // // // // // // // // //         {url}
// // // // // // // // // // //       </a>
// // // // // // // // // // //     );
// // // // // // // // // // //   };

// // // // // // // // // // //   return (
// // // // // // // // // // //     <div style={{ maxWidth: "900px", margin: "0 auto", padding: "20px" }}>
// // // // // // // // // // //       <h2 style={{ textAlign: "center", marginBottom: "20px" }}>🎯 Job Seeker Dashboard</h2>

// // // // // // // // // // //       {/* Tabs */}
// // // // // // // // // // //       <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
// // // // // // // // // // //         <button
// // // // // // // // // // //           onClick={() => setActiveTab("jobs")}
// // // // // // // // // // //           style={{
// // // // // // // // // // //             padding: "10px 20px",
// // // // // // // // // // //             marginRight: "10px",
// // // // // // // // // // //             border: "none",
// // // // // // // // // // //             borderRadius: "6px",
// // // // // // // // // // //             background: activeTab === "jobs" ? "#3498db" : "#ecf0f1",
// // // // // // // // // // //             color: activeTab === "jobs" ? "white" : "black",
// // // // // // // // // // //             cursor: "pointer",
// // // // // // // // // // //           }}
// // // // // // // // // // //         >
// // // // // // // // // // //           🏢 Available Jobs
// // // // // // // // // // //         </button>
// // // // // // // // // // //         <button
// // // // // // // // // // //           onClick={() => setActiveTab("applications")}
// // // // // // // // // // //           style={{
// // // // // // // // // // //             padding: "10px 20px",
// // // // // // // // // // //             marginRight: "10px",
// // // // // // // // // // //             border: "none",
// // // // // // // // // // //             borderRadius: "6px",
// // // // // // // // // // //             background: activeTab === "applications" ? "#3498db" : "#ecf0f1",
// // // // // // // // // // //             color: activeTab === "applications" ? "white" : "black",
// // // // // // // // // // //             cursor: "pointer",
// // // // // // // // // // //           }}
// // // // // // // // // // //         >
// // // // // // // // // // //           📑 My Applications
// // // // // // // // // // //         </button>
// // // // // // // // // // //         <button
// // // // // // // // // // //           onClick={() => setActiveTab("saved")}
// // // // // // // // // // //           style={{
// // // // // // // // // // //             padding: "10px 20px",
// // // // // // // // // // //             border: "none",
// // // // // // // // // // //             borderRadius: "6px",
// // // // // // // // // // //             background: activeTab === "saved" ? "#3498db" : "#ecf0f1",
// // // // // // // // // // //             color: activeTab === "saved" ? "white" : "black",
// // // // // // // // // // //             cursor: "pointer",
// // // // // // // // // // //           }}
// // // // // // // // // // //         >
// // // // // // // // // // //           💾 Saved Jobs
// // // // // // // // // // //         </button>
// // // // // // // // // // //       </div>

// // // // // // // // // // //       {/* Available Jobs */}
// // // // // // // // // // //       {activeTab === "jobs" && (
// // // // // // // // // // //         <div style={{ display: "grid", gap: "20px" }}>
// // // // // // // // // // //           {jobs.length === 0 ? (
// // // // // // // // // // //             <p>No jobs available.</p>
// // // // // // // // // // //           ) : (
// // // // // // // // // // //             jobs.map((job) => (
// // // // // // // // // // //               <div
// // // // // // // // // // //                 key={job.id}
// // // // // // // // // // //                 style={{
// // // // // // // // // // //                   border: "1px solid #ddd",
// // // // // // // // // // //                   borderRadius: "10px",
// // // // // // // // // // //                   padding: "20px",
// // // // // // // // // // //                   background: "#fff",
// // // // // // // // // // //                   boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
// // // // // // // // // // //                 }}
// // // // // // // // // // //               >
// // // // // // // // // // //                 <h4>{job.title}</h4>
// // // // // // // // // // //                 <p>{job.description}</p>
// // // // // // // // // // //                 <p>📍 {job.location} | 💰 {job.salary}</p>
// // // // // // // // // // //                 <p>🕒 {job.jobType} | 🏢 {job.workMode}</p>
// // // // // // // // // // //                 <p><strong>🏢 {job.companyName}</strong></p>
// // // // // // // // // // //                 <p>{job.companyAbout}</p>
// // // // // // // // // // //                 <p>🌐 {renderCompanyWebsite(job.companyWebsite)}</p>

// // // // // // // // // // //                 <button
// // // // // // // // // // //                   onClick={() => applyForJob(job.id)}
// // // // // // // // // // //                   style={{
// // // // // // // // // // //                     padding: "6px 12px",
// // // // // // // // // // //                     marginRight: "10px",
// // // // // // // // // // //                     background: "#2ecc71",
// // // // // // // // // // //                     color: "white",
// // // // // // // // // // //                     border: "none",
// // // // // // // // // // //                     borderRadius: "5px",
// // // // // // // // // // //                   }}
// // // // // // // // // // //                 >
// // // // // // // // // // //                   Apply
// // // // // // // // // // //                 </button>
// // // // // // // // // // //                 <button
// // // // // // // // // // //                   onClick={() => saveJob(job)}
// // // // // // // // // // //                   style={{
// // // // // // // // // // //                     padding: "6px 12px",
// // // // // // // // // // //                     background: "#3498db",
// // // // // // // // // // //                     color: "white",
// // // // // // // // // // //                     border: "none",
// // // // // // // // // // //                     borderRadius: "5px",
// // // // // // // // // // //                   }}
// // // // // // // // // // //                 >
// // // // // // // // // // //                   Save Job
// // // // // // // // // // //                 </button>
// // // // // // // // // // //               </div>
// // // // // // // // // // //             ))
// // // // // // // // // // //           )}
// // // // // // // // // // //         </div>
// // // // // // // // // // //       )}

// // // // // // // // // // //       {/* My Applications */}
// // // // // // // // // // //       {activeTab === "applications" && (
// // // // // // // // // // //         <div style={{ display: "grid", gap: "20px" }}>
// // // // // // // // // // //           {applications.filter((app) => app.seekerEmail === user.email).length === 0 ? (
// // // // // // // // // // //             <p>You haven’t applied for any jobs yet.</p>
// // // // // // // // // // //           ) : (
// // // // // // // // // // //             applications
// // // // // // // // // // //               .filter((app) => app.seekerEmail === user.email)
// // // // // // // // // // //               .map((app, i) => {
// // // // // // // // // // //                 const job = jobs.find((j) => j.id === app.jobId);
// // // // // // // // // // //                 return (
// // // // // // // // // // //                   <div
// // // // // // // // // // //                     key={i}
// // // // // // // // // // //                     style={{
// // // // // // // // // // //                       border: "1px solid #ddd",
// // // // // // // // // // //                       borderRadius: "10px",
// // // // // // // // // // //                       padding: "20px",
// // // // // // // // // // //                       background: "#fff",
// // // // // // // // // // //                       boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
// // // // // // // // // // //                     }}
// // // // // // // // // // //                   >
// // // // // // // // // // //                     <h4>{job?.title || "Job Deleted"}</h4>
// // // // // // // // // // //                     <p>{job?.description}</p>
// // // // // // // // // // //                     <p>📍 {job?.location} | 💰 {job?.salary}</p>
// // // // // // // // // // //                     <p>🕒 {job?.jobType} | 🏢 {job?.workMode}</p>
// // // // // // // // // // //                     <p><strong>🏢 {job?.companyName}</strong></p>
// // // // // // // // // // //                     <p>{job?.companyAbout}</p>
// // // // // // // // // // //                     <p>🌐 {renderCompanyWebsite(job?.companyWebsite)}</p>
// // // // // // // // // // //                     <p>Status: <strong>{app.status}</strong></p>
// // // // // // // // // // //                     {app.status !== "Rejected" && (
// // // // // // // // // // //                       <button
// // // // // // // // // // //                         onClick={() => withdrawApplication(app.jobId)}
// // // // // // // // // // //                         style={{
// // // // // // // // // // //                           padding: "6px 12px",
// // // // // // // // // // //                           background: "#e74c3c",
// // // // // // // // // // //                           color: "white",
// // // // // // // // // // //                           border: "none",
// // // // // // // // // // //                           borderRadius: "5px",
// // // // // // // // // // //                         }}
// // // // // // // // // // //                       >
// // // // // // // // // // //                         Withdraw
// // // // // // // // // // //                       </button>
// // // // // // // // // // //                     )}
// // // // // // // // // // //                   </div>
// // // // // // // // // // //                 );
// // // // // // // // // // //               })
// // // // // // // // // // //           )}
// // // // // // // // // // //         </div>
// // // // // // // // // // //       )}

// // // // // // // // // // //       {/* Saved Jobs */}
// // // // // // // // // // //       {activeTab === "saved" && (
// // // // // // // // // // //         <div style={{ display: "grid", gap: "20px" }}>
// // // // // // // // // // //           {savedJobs.length === 0 ? (
// // // // // // // // // // //             <p>No saved jobs yet.</p>
// // // // // // // // // // //           ) : (
// // // // // // // // // // //             savedJobs.map((job) => (
// // // // // // // // // // //               <div
// // // // // // // // // // //                 key={job.id}
// // // // // // // // // // //                 style={{
// // // // // // // // // // //                   border: "1px solid #ddd",
// // // // // // // // // // //                   borderRadius: "10px",
// // // // // // // // // // //                   padding: "20px",
// // // // // // // // // // //                   background: "#fff",
// // // // // // // // // // //                   boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
// // // // // // // // // // //                 }}
// // // // // // // // // // //               >
// // // // // // // // // // //                 <h4>{job.title}</h4>
// // // // // // // // // // //                 <p>{job.description}</p>
// // // // // // // // // // //                 <p>📍 {job.location} | 💰 {job.salary}</p>
// // // // // // // // // // //                 <p>🕒 {job.jobType} | 🏢 {job.workMode}</p>
// // // // // // // // // // //                 <p><strong>🏢 {job.companyName}</strong></p>
// // // // // // // // // // //                 <p>{job.companyAbout}</p>
// // // // // // // // // // //                 <p>🌐 {renderCompanyWebsite(job.companyWebsite)}</p>

// // // // // // // // // // //                 <button
// // // // // // // // // // //                   onClick={() => removeSavedJob(job.id)}
// // // // // // // // // // //                   style={{
// // // // // // // // // // //                     padding: "6px 12px",
// // // // // // // // // // //                     background: "#e67e22",
// // // // // // // // // // //                     color: "white",
// // // // // // // // // // //                     border: "none",
// // // // // // // // // // //                     borderRadius: "5px",
// // // // // // // // // // //                   }}
// // // // // // // // // // //                 >
// // // // // // // // // // //                   Remove
// // // // // // // // // // //                 </button>
// // // // // // // // // // //               </div>
// // // // // // // // // // //             ))
// // // // // // // // // // //           )}
// // // // // // // // // // //         </div>
// // // // // // // // // // //       )}
// // // // // // // // // // //     </div>
// // // // // // // // // // //   );
// // // // // // // // // // // }













// // // // // // // // // // // import React, { useEffect, useState } from "react";

// // // // // // // // // // // export default function SeekerDashboard() {
// // // // // // // // // // //   const user = JSON.parse(localStorage.getItem("user"));
// // // // // // // // // // //   const [jobs, setJobs] = useState([]);
// // // // // // // // // // //   const [applications, setApplications] = useState([]);
// // // // // // // // // // //   const [savedJobs, setSavedJobs] = useState([]);
// // // // // // // // // // //   const [activeTab, setActiveTab] = useState("jobs");
// // // // // // // // // // //   const [searchTerm, setSearchTerm] = useState("");

// // // // // // // // // // //   useEffect(() => {
// // // // // // // // // // //     setJobs(JSON.parse(localStorage.getItem("jobs")) || []);
// // // // // // // // // // //     setApplications(JSON.parse(localStorage.getItem("applications")) || []);
// // // // // // // // // // //     setSavedJobs(JSON.parse(localStorage.getItem("savedJobs")) || []);
// // // // // // // // // // //   }, []);

// // // // // // // // // // //   const applyForJob = (jobId) => {
// // // // // // // // // // //     const newApp = { jobId, seekerEmail: user.email, status: "Pending" };
// // // // // // // // // // //     const updatedApps = [...applications, newApp];
// // // // // // // // // // //     setApplications(updatedApps);
// // // // // // // // // // //     localStorage.setItem("applications", JSON.stringify(updatedApps));
// // // // // // // // // // //   };

// // // // // // // // // // //   const saveJob = (job) => {
// // // // // // // // // // //     if (savedJobs.find((saved) => saved.id === job.id)) return;
// // // // // // // // // // //     const updated = [...savedJobs, job];
// // // // // // // // // // //     setSavedJobs(updated);
// // // // // // // // // // //     localStorage.setItem("savedJobs", JSON.stringify(updated));
// // // // // // // // // // //   };

// // // // // // // // // // //   const withdrawApplication = (jobId) => {
// // // // // // // // // // //     const updatedApps = applications.filter(
// // // // // // // // // // //       (app) => !(app.jobId === jobId && app.seekerEmail === user.email)
// // // // // // // // // // //     );
// // // // // // // // // // //     setApplications(updatedApps);
// // // // // // // // // // //     localStorage.setItem("applications", JSON.stringify(updatedApps));
// // // // // // // // // // //   };

// // // // // // // // // // //   const removeSavedJob = (id) => {
// // // // // // // // // // //     const updated = savedJobs.filter((job) => job.id !== id);
// // // // // // // // // // //     setSavedJobs(updated);
// // // // // // // // // // //     localStorage.setItem("savedJobs", JSON.stringify(updated));
// // // // // // // // // // //   };

// // // // // // // // // // //   const renderCompanyWebsite = (url) => {
// // // // // // // // // // //     if (!url) return "No website provided";
// // // // // // // // // // //     return (
// // // // // // // // // // //       <a
// // // // // // // // // // //         href={url.startsWith("http") ? url : `https://${url}`}
// // // // // // // // // // //         target="_blank"
// // // // // // // // // // //         rel="noopener noreferrer"
// // // // // // // // // // //         style={{ color: "#3498db", textDecoration: "underline" }}
// // // // // // // // // // //       >
// // // // // // // // // // //         {url}
// // // // // // // // // // //       </a>
// // // // // // // // // // //     );
// // // // // // // // // // //   };

// // // // // // // // // // //   const filteredJobs = jobs.filter(
// // // // // // // // // // //     (job) =>
// // // // // // // // // // //       job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // // // // // // // //       job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // // // // // // // //       job.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // // // // // // // //       job.jobType.toLowerCase().includes(searchTerm.toLowerCase())
// // // // // // // // // // //   );

// // // // // // // // // // //   return (
// // // // // // // // // // //     <div style={{ maxWidth: "900px", margin: "0 auto", padding: "20px" }}>
// // // // // // // // // // //       <h2 style={{ textAlign: "center", marginBottom: "20px" }}>🎯 Job Seeker Dashboard</h2>

// // // // // // // // // // //       {/* Tabs */}
// // // // // // // // // // //       <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
// // // // // // // // // // //         <button
// // // // // // // // // // //           onClick={() => setActiveTab("jobs")}
// // // // // // // // // // //           style={{
// // // // // // // // // // //             padding: "10px 20px",
// // // // // // // // // // //             marginRight: "10px",
// // // // // // // // // // //             border: "none",
// // // // // // // // // // //             borderRadius: "6px",
// // // // // // // // // // //             background: activeTab === "jobs" ? "#3498db" : "#ecf0f1",
// // // // // // // // // // //             color: activeTab === "jobs" ? "white" : "black",
// // // // // // // // // // //             cursor: "pointer",
// // // // // // // // // // //           }}
// // // // // // // // // // //         >
// // // // // // // // // // //           🏢 Available Jobs
// // // // // // // // // // //         </button>
// // // // // // // // // // //         <button
// // // // // // // // // // //           onClick={() => setActiveTab("applications")}
// // // // // // // // // // //           style={{
// // // // // // // // // // //             padding: "10px 20px",
// // // // // // // // // // //             marginRight: "10px",
// // // // // // // // // // //             border: "none",
// // // // // // // // // // //             borderRadius: "6px",
// // // // // // // // // // //             background: activeTab === "applications" ? "#3498db" : "#ecf0f1",
// // // // // // // // // // //             color: activeTab === "applications" ? "white" : "black",
// // // // // // // // // // //             cursor: "pointer",
// // // // // // // // // // //           }}
// // // // // // // // // // //         >
// // // // // // // // // // //           📑 My Applications
// // // // // // // // // // //         </button>
// // // // // // // // // // //         <button
// // // // // // // // // // //           onClick={() => setActiveTab("saved")}
// // // // // // // // // // //           style={{
// // // // // // // // // // //             padding: "10px 20px",
// // // // // // // // // // //             border: "none",
// // // // // // // // // // //             borderRadius: "6px",
// // // // // // // // // // //             background: activeTab === "saved" ? "#3498db" : "#ecf0f1",
// // // // // // // // // // //             color: activeTab === "saved" ? "white" : "black",
// // // // // // // // // // //             cursor: "pointer",
// // // // // // // // // // //           }}
// // // // // // // // // // //         >
// // // // // // // // // // //           💾 Saved Jobs
// // // // // // // // // // //         </button>
// // // // // // // // // // //       </div>

// // // // // // // // // // //       {/* 🔍 Search only in Available Jobs tab */}
// // // // // // // // // // //       {activeTab === "jobs" && (
// // // // // // // // // // //         <input
// // // // // // // // // // //           type="text"
// // // // // // // // // // //           placeholder="Search jobs..."
// // // // // // // // // // //           value={searchTerm}
// // // // // // // // // // //           onChange={(e) => setSearchTerm(e.target.value)}
// // // // // // // // // // //           style={{
// // // // // // // // // // //             width: "100%",
// // // // // // // // // // //             padding: "10px",
// // // // // // // // // // //             marginBottom: "20px",
// // // // // // // // // // //             borderRadius: "6px",
// // // // // // // // // // //             border: "1px solid #ddd",
// // // // // // // // // // //           }}
// // // // // // // // // // //         />
// // // // // // // // // // //       )}

// // // // // // // // // // //       {/* Available Jobs */}
// // // // // // // // // // //       {activeTab === "jobs" && (
// // // // // // // // // // //         <div style={{ display: "grid", gap: "20px" }}>
// // // // // // // // // // //           {filteredJobs.length === 0 ? (
// // // // // // // // // // //             <p>No jobs found.</p>
// // // // // // // // // // //           ) : (
// // // // // // // // // // //             filteredJobs.map((job) => (
// // // // // // // // // // //               <div
// // // // // // // // // // //                 key={job.id}
// // // // // // // // // // //                 style={{
// // // // // // // // // // //                   border: "1px solid #ddd",
// // // // // // // // // // //                   borderRadius: "10px",
// // // // // // // // // // //                   padding: "20px",
// // // // // // // // // // //                   background: "#fff",
// // // // // // // // // // //                   boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
// // // // // // // // // // //                 }}
// // // // // // // // // // //               >
// // // // // // // // // // //                 <h4>{job.title}</h4>
// // // // // // // // // // //                 <p>{job.description}</p>
// // // // // // // // // // //                 <p>📍 {job.location} | 💰 {job.salary}</p>
// // // // // // // // // // //                 <p>🕒 {job.jobType} | 🏢 {job.workMode}</p>
// // // // // // // // // // //                 <p><strong>🏢 {job.companyName}</strong></p>
// // // // // // // // // // //                 <p>{job.companyAbout}</p>
// // // // // // // // // // //                 <p>🌐 {renderCompanyWebsite(job.companyWebsite)}</p>

// // // // // // // // // // //                 <button
// // // // // // // // // // //                   onClick={() => applyForJob(job.id)}
// // // // // // // // // // //                   style={{
// // // // // // // // // // //                     padding: "6px 12px",
// // // // // // // // // // //                     marginRight: "10px",
// // // // // // // // // // //                     background: "#2ecc71",
// // // // // // // // // // //                     color: "white",
// // // // // // // // // // //                     border: "none",
// // // // // // // // // // //                     borderRadius: "5px",
// // // // // // // // // // //                   }}
// // // // // // // // // // //                 >
// // // // // // // // // // //                   Apply
// // // // // // // // // // //                 </button>
// // // // // // // // // // //                 <button
// // // // // // // // // // //                   onClick={() => saveJob(job)}
// // // // // // // // // // //                   style={{
// // // // // // // // // // //                     padding: "6px 12px",
// // // // // // // // // // //                     background: "#3498db",
// // // // // // // // // // //                     color: "white",
// // // // // // // // // // //                     border: "none",
// // // // // // // // // // //                     borderRadius: "5px",
// // // // // // // // // // //                   }}
// // // // // // // // // // //                 >
// // // // // // // // // // //                   Save Job
// // // // // // // // // // //                 </button>
// // // // // // // // // // //               </div>
// // // // // // // // // // //             ))
// // // // // // // // // // //           )}
// // // // // // // // // // //         </div>
// // // // // // // // // // //       )}

// // // // // // // // // // //       {/* My Applications */}
// // // // // // // // // // //       {activeTab === "applications" && (
// // // // // // // // // // //         <div style={{ display: "grid", gap: "20px" }}>
// // // // // // // // // // //           {applications.filter((app) => app.seekerEmail === user.email).length === 0 ? (
// // // // // // // // // // //             <p>You haven’t applied for any jobs yet.</p>
// // // // // // // // // // //           ) : (
// // // // // // // // // // //             applications
// // // // // // // // // // //               .filter((app) => app.seekerEmail === user.email)
// // // // // // // // // // //               .map((app, i) => {
// // // // // // // // // // //                 const job = jobs.find((j) => j.id === app.jobId);
// // // // // // // // // // //                 return (
// // // // // // // // // // //                   <div
// // // // // // // // // // //                     key={i}
// // // // // // // // // // //                     style={{
// // // // // // // // // // //                       border: "1px solid #ddd",
// // // // // // // // // // //                       borderRadius: "10px",
// // // // // // // // // // //                       padding: "20px",
// // // // // // // // // // //                       background: "#fff",
// // // // // // // // // // //                       boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
// // // // // // // // // // //                     }}
// // // // // // // // // // //                   >
// // // // // // // // // // //                     <h4>{job?.title || "Job Deleted"}</h4>
// // // // // // // // // // //                     <p>{job?.description}</p>
// // // // // // // // // // //                     <p>📍 {job?.location} | 💰 {job?.salary}</p>
// // // // // // // // // // //                     <p>🕒 {job?.jobType} | 🏢 {job?.workMode}</p>
// // // // // // // // // // //                     <p><strong>🏢 {job?.companyName}</strong></p>
// // // // // // // // // // //                     <p>{job?.companyAbout}</p>
// // // // // // // // // // //                     <p>🌐 {renderCompanyWebsite(job?.companyWebsite)}</p>
// // // // // // // // // // //                     <p>Status: <strong>{app.status}</strong></p>
// // // // // // // // // // //                     {app.status !== "Rejected" && (
// // // // // // // // // // //                       <button
// // // // // // // // // // //                         onClick={() => withdrawApplication(app.jobId)}
// // // // // // // // // // //                         style={{
// // // // // // // // // // //                           padding: "6px 12px",
// // // // // // // // // // //                           background: "#e74c3c",
// // // // // // // // // // //                           color: "white",
// // // // // // // // // // //                           border: "none",
// // // // // // // // // // //                           borderRadius: "5px",
// // // // // // // // // // //                         }}
// // // // // // // // // // //                       >
// // // // // // // // // // //                         Withdraw
// // // // // // // // // // //                       </button>
// // // // // // // // // // //                     )}
// // // // // // // // // // //                   </div>
// // // // // // // // // // //                 );
// // // // // // // // // // //               })
// // // // // // // // // // //           )}
// // // // // // // // // // //         </div>
// // // // // // // // // // //       )}

// // // // // // // // // // //       {/* Saved Jobs */}
// // // // // // // // // // //       {activeTab === "saved" && (
// // // // // // // // // // //         <div style={{ display: "grid", gap: "20px" }}>
// // // // // // // // // // //           {savedJobs.length === 0 ? (
// // // // // // // // // // //             <p>No saved jobs yet.</p>
// // // // // // // // // // //           ) : (
// // // // // // // // // // //             savedJobs.map((job) => (
// // // // // // // // // // //               <div
// // // // // // // // // // //                 key={job.id}
// // // // // // // // // // //                 style={{
// // // // // // // // // // //                   border: "1px solid #ddd",
// // // // // // // // // // //                   borderRadius: "10px",
// // // // // // // // // // //                   padding: "20px",
// // // // // // // // // // //                   background: "#fff",
// // // // // // // // // // //                   boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
// // // // // // // // // // //                 }}
// // // // // // // // // // //               >
// // // // // // // // // // //                 <h4>{job.title}</h4>
// // // // // // // // // // //                 <p>{job.description}</p>
// // // // // // // // // // //                 <p>📍 {job.location} | 💰 {job.salary}</p>
// // // // // // // // // // //                 <p>🕒 {job.jobType} | 🏢 {job.workMode}</p>
// // // // // // // // // // //                 <p><strong>🏢 {job.companyName}</strong></p>
// // // // // // // // // // //                 <p>{job.companyAbout}</p>
// // // // // // // // // // //                 <p>🌐 {renderCompanyWebsite(job.companyWebsite)}</p>

// // // // // // // // // // //                 <button
// // // // // // // // // // //                   onClick={() => removeSavedJob(job.id)}
// // // // // // // // // // //                   style={{
// // // // // // // // // // //                     padding: "6px 12px",
// // // // // // // // // // //                     background: "#e67e22",
// // // // // // // // // // //                     color: "white",
// // // // // // // // // // //                     border: "none",
// // // // // // // // // // //                     borderRadius: "5px",
// // // // // // // // // // //                   }}
// // // // // // // // // // //                 >
// // // // // // // // // // //                   Remove
// // // // // // // // // // //                 </button>
// // // // // // // // // // //               </div>
// // // // // // // // // // //             ))
// // // // // // // // // // //           )}
// // // // // // // // // // //         </div>
// // // // // // // // // // //       )}
// // // // // // // // // // //     </div>
// // // // // // // // // // //   );
// // // // // // // // // // // }


// // // // // // // // // // import React, { useEffect, useState } from "react";

// // // // // // // // // // export default function SeekerDashboard() {
// // // // // // // // // //   const user = JSON.parse(localStorage.getItem("user"));
// // // // // // // // // //   const [jobs, setJobs] = useState([]);
// // // // // // // // // //   const [applications, setApplications] = useState([]);
// // // // // // // // // //   const [savedJobs, setSavedJobs] = useState([]);
// // // // // // // // // //   const [activeTab, setActiveTab] = useState("jobs");
// // // // // // // // // //   const [searchTerm, setSearchTerm] = useState("");

// // // // // // // // // //   useEffect(() => {
// // // // // // // // // //     setJobs(JSON.parse(localStorage.getItem("jobs")) || []);
// // // // // // // // // //     setApplications(JSON.parse(localStorage.getItem("applications")) || []);
// // // // // // // // // //     setSavedJobs(JSON.parse(localStorage.getItem("savedJobs")) || []);
// // // // // // // // // //   }, []);

// // // // // // // // // //   const applyForJob = (jobId) => {
// // // // // // // // // //     const newApp = { jobId, seekerEmail: user.email, status: "Pending" };
// // // // // // // // // //     const updatedApps = [...applications, newApp];
// // // // // // // // // //     setApplications(updatedApps);
// // // // // // // // // //     localStorage.setItem("applications", JSON.stringify(updatedApps));
// // // // // // // // // //   };

// // // // // // // // // //   const saveJob = (job) => {
// // // // // // // // // //     if (savedJobs.find((saved) => saved.id === job.id)) return;
// // // // // // // // // //     const updated = [...savedJobs, job];
// // // // // // // // // //     setSavedJobs(updated);
// // // // // // // // // //     localStorage.setItem("savedJobs", JSON.stringify(updated));
// // // // // // // // // //   };

// // // // // // // // // //   const withdrawApplication = (jobId) => {
// // // // // // // // // //     const updatedApps = applications.filter(
// // // // // // // // // //       (app) => !(app.jobId === jobId && app.seekerEmail === user.email)
// // // // // // // // // //     );
// // // // // // // // // //     setApplications(updatedApps);
// // // // // // // // // //     localStorage.setItem("applications", JSON.stringify(updatedApps));
// // // // // // // // // //   };

// // // // // // // // // //   const removeSavedJob = (id) => {
// // // // // // // // // //     const updated = savedJobs.filter((job) => job.id !== id);
// // // // // // // // // //     setSavedJobs(updated);
// // // // // // // // // //     localStorage.setItem("savedJobs", JSON.stringify(updated));
// // // // // // // // // //   };

// // // // // // // // // //   const renderCompanyWebsite = (url) => {
// // // // // // // // // //     if (!url) return "No website provided";
// // // // // // // // // //     return (
// // // // // // // // // //       <a
// // // // // // // // // //         href={url.startsWith("http") ? url : `https://${url}`}
// // // // // // // // // //         target="_blank"
// // // // // // // // // //         rel="noopener noreferrer"
// // // // // // // // // //         style={{ color: "#3498db", textDecoration: "underline" }}
// // // // // // // // // //       >
// // // // // // // // // //         {url}
// // // // // // // // // //       </a>
// // // // // // // // // //     );
// // // // // // // // // //   };

// // // // // // // // // //   const filteredJobs = jobs.filter(
// // // // // // // // // //     (job) =>
// // // // // // // // // //       job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // // // // // // //       job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // // // // // // //       job.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
// // // // // // // // // //       job.jobType.toLowerCase().includes(searchTerm.toLowerCase())
// // // // // // // // // //   );

// // // // // // // // // //   return (
// // // // // // // // // //     <div style={{ maxWidth: "900px", margin: "0 auto", padding: "20px" }}>
// // // // // // // // // //       <h2 style={{ textAlign: "center", marginBottom: "20px" }}>🎯 Job Seeker Dashboard</h2>

// // // // // // // // // //       {/* Tabs */}
// // // // // // // // // //       <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
// // // // // // // // // //         <button
// // // // // // // // // //           onClick={() => setActiveTab("jobs")}
// // // // // // // // // //           style={{
// // // // // // // // // //             padding: "10px 20px",
// // // // // // // // // //             marginRight: "10px",
// // // // // // // // // //             border: "none",
// // // // // // // // // //             borderRadius: "6px",
// // // // // // // // // //             background: activeTab === "jobs" ? "#3498db" : "#ecf0f1",
// // // // // // // // // //             color: activeTab === "jobs" ? "white" : "black",
// // // // // // // // // //             cursor: "pointer",
// // // // // // // // // //           }}
// // // // // // // // // //         >
// // // // // // // // // //           🏢 Available Jobs
// // // // // // // // // //         </button>
// // // // // // // // // //         <button
// // // // // // // // // //           onClick={() => setActiveTab("applications")}
// // // // // // // // // //           style={{
// // // // // // // // // //             padding: "10px 20px",
// // // // // // // // // //             marginRight: "10px",
// // // // // // // // // //             border: "none",
// // // // // // // // // //             borderRadius: "6px",
// // // // // // // // // //             background: activeTab === "applications" ? "#3498db" : "#ecf0f1",
// // // // // // // // // //             color: activeTab === "applications" ? "white" : "black",
// // // // // // // // // //             cursor: "pointer",
// // // // // // // // // //           }}
// // // // // // // // // //         >
// // // // // // // // // //           📑 My Applications
// // // // // // // // // //         </button>
// // // // // // // // // //         <button
// // // // // // // // // //           onClick={() => setActiveTab("saved")}
// // // // // // // // // //           style={{
// // // // // // // // // //             padding: "10px 20px",
// // // // // // // // // //             border: "none",
// // // // // // // // // //             borderRadius: "6px",
// // // // // // // // // //             background: activeTab === "saved" ? "#3498db" : "#ecf0f1",
// // // // // // // // // //             color: activeTab === "saved" ? "white" : "black",
// // // // // // // // // //             cursor: "pointer",
// // // // // // // // // //           }}
// // // // // // // // // //         >
// // // // // // // // // //           💾 Saved Jobs
// // // // // // // // // //         </button>
// // // // // // // // // //       </div>

// // // // // // // // // //       {/* 🔍 Search only in Available Jobs tab */}
// // // // // // // // // //       {activeTab === "jobs" && (
// // // // // // // // // //         <input
// // // // // // // // // //           type="text"
// // // // // // // // // //           placeholder="Search jobs..."
// // // // // // // // // //           value={searchTerm}
// // // // // // // // // //           onChange={(e) => setSearchTerm(e.target.value)}
// // // // // // // // // //           style={{
// // // // // // // // // //             width: "100%",
// // // // // // // // // //             padding: "10px",
// // // // // // // // // //             marginBottom: "20px",
// // // // // // // // // //             borderRadius: "6px",
// // // // // // // // // //             border: "1px solid #ddd",
// // // // // // // // // //           }}
// // // // // // // // // //         />
// // // // // // // // // //       )}

// // // // // // // // // //       {/* Available Jobs */}
// // // // // // // // // //       {activeTab === "jobs" && (
// // // // // // // // // //         <div style={{ display: "grid", gap: "20px" }}>
// // // // // // // // // //           {filteredJobs.length === 0 ? (
// // // // // // // // // //             <p>No jobs found.</p>
// // // // // // // // // //           ) : (
// // // // // // // // // //             filteredJobs.map((job) => (
// // // // // // // // // //               <div
// // // // // // // // // //                 key={job.id}
// // // // // // // // // //                 style={{
// // // // // // // // // //                   border: "1px solid #ddd",
// // // // // // // // // //                   borderRadius: "10px",
// // // // // // // // // //                   padding: "20px",
// // // // // // // // // //                   background: "#fff",
// // // // // // // // // //                   boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
// // // // // // // // // //                 }}
// // // // // // // // // //               >
// // // // // // // // // //                 <h4>{job.title}</h4>
// // // // // // // // // //                 <p>{job.description}</p>
// // // // // // // // // //                 <p>📍 {job.location} | 💰 {job.salary}</p>
// // // // // // // // // //                 <p>🕒 {job.jobType} | 🏢 {job.workMode}</p>
// // // // // // // // // //                 <p><strong>🏢 {job.companyName}</strong></p>
// // // // // // // // // //                 <p>{job.companyAbout}</p>
// // // // // // // // // //                 <p>🌐 {renderCompanyWebsite(job.companyWebsite)}</p>

// // // // // // // // // //                 <button
// // // // // // // // // //                   onClick={() => applyForJob(job.id)}
// // // // // // // // // //                   style={{
// // // // // // // // // //                     padding: "6px 12px",
// // // // // // // // // //                     marginRight: "10px",
// // // // // // // // // //                     background: "#2ecc71",
// // // // // // // // // //                     color: "white",
// // // // // // // // // //                     border: "none",
// // // // // // // // // //                     borderRadius: "5px",
// // // // // // // // // //                   }}
// // // // // // // // // //                 >
// // // // // // // // // //                   Apply
// // // // // // // // // //                 </button>
// // // // // // // // // //                 <button
// // // // // // // // // //                   onClick={() => saveJob(job)}
// // // // // // // // // //                   style={{
// // // // // // // // // //                     padding: "6px 12px",
// // // // // // // // // //                     background: "#3498db",
// // // // // // // // // //                     color: "white",
// // // // // // // // // //                     border: "none",
// // // // // // // // // //                     borderRadius: "5px",
// // // // // // // // // //                   }}
// // // // // // // // // //                 >
// // // // // // // // // //                   Save Job
// // // // // // // // // //                 </button>
// // // // // // // // // //               </div>
// // // // // // // // // //             ))
// // // // // // // // // //           )}
// // // // // // // // // //         </div>
// // // // // // // // // //       )}

// // // // // // // // // //       {/* My Applications */}
// // // // // // // // // //       {activeTab === "applications" && (
// // // // // // // // // //         <div style={{ display: "grid", gap: "20px" }}>
// // // // // // // // // //           {applications.filter((app) => app.seekerEmail === user.email).length === 0 ? (
// // // // // // // // // //             <p>You haven’t applied for any jobs yet.</p>
// // // // // // // // // //           ) : (
// // // // // // // // // //             applications
// // // // // // // // // //               .filter((app) => app.seekerEmail === user.email)
// // // // // // // // // //               .map((app, i) => {
// // // // // // // // // //                 const job = jobs.find((j) => j.id === app.jobId);
// // // // // // // // // //                 return (
// // // // // // // // // //                   <div
// // // // // // // // // //                     key={i}
// // // // // // // // // //                     style={{
// // // // // // // // // //                       border: "1px solid #ddd",
// // // // // // // // // //                       borderRadius: "10px",
// // // // // // // // // //                       padding: "20px",
// // // // // // // // // //                       background: "#fff",
// // // // // // // // // //                       boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
// // // // // // // // // //                     }}
// // // // // // // // // //                   >
// // // // // // // // // //                     <h4>{job?.title || "Job Deleted"}</h4>
// // // // // // // // // //                     <p>{job?.description}</p>
// // // // // // // // // //                     <p>📍 {job?.location} | 💰 {job?.salary}</p>
// // // // // // // // // //                     <p>🕒 {job?.jobType} | 🏢 {job?.workMode}</p>
// // // // // // // // // //                     <p><strong>🏢 {job?.companyName}</strong></p>
// // // // // // // // // //                     <p>{job?.companyAbout}</p>
// // // // // // // // // //                     <p>🌐 {renderCompanyWebsite(job?.companyWebsite)}</p>
// // // // // // // // // //                     <p>Status: <strong>{app.status}</strong></p>
// // // // // // // // // //                     {app.status !== "Rejected" && (
// // // // // // // // // //                       <button
// // // // // // // // // //                         onClick={() => withdrawApplication(app.jobId)}
// // // // // // // // // //                         style={{
// // // // // // // // // //                           padding: "6px 12px",
// // // // // // // // // //                           background: "#e74c3c",
// // // // // // // // // //                           color: "white",
// // // // // // // // // //                           border: "none",
// // // // // // // // // //                           borderRadius: "5px",
// // // // // // // // // //                         }}
// // // // // // // // // //                       >
// // // // // // // // // //                         Withdraw
// // // // // // // // // //                       </button>
// // // // // // // // // //                     )}
// // // // // // // // // //                   </div>
// // // // // // // // // //                 );
// // // // // // // // // //               })
// // // // // // // // // //           )}
// // // // // // // // // //         </div>
// // // // // // // // // //       )}

// // // // // // // // // //       {/* Saved Jobs */}
// // // // // // // // // //       {activeTab === "saved" && (
// // // // // // // // // //         <div style={{ display: "grid", gap: "20px" }}>
// // // // // // // // // //           {savedJobs.length === 0 ? (
// // // // // // // // // //             <p>No saved jobs yet.</p>
// // // // // // // // // //           ) : (
// // // // // // // // // //             savedJobs.map((job) => (
// // // // // // // // // //               <div
// // // // // // // // // //                 key={job.id}
// // // // // // // // // //                 style={{
// // // // // // // // // //                   border: "1px solid #ddd",
// // // // // // // // // //                   borderRadius: "10px",
// // // // // // // // // //                   padding: "20px",
// // // // // // // // // //                   background: "#fff",
// // // // // // // // // //                   boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
// // // // // // // // // //                 }}
// // // // // // // // // //               >
// // // // // // // // // //                 <h4>{job.title}</h4>
// // // // // // // // // //                 <p>{job.description}</p>
// // // // // // // // // //                 <p>📍 {job.location} | 💰 {job.salary}</p>
// // // // // // // // // //                 <p>🕒 {job.jobType} | 🏢 {job.workMode}</p>
// // // // // // // // // //                 <p><strong>🏢 {job.companyName}</strong></p>
// // // // // // // // // //                 <p>{job.companyAbout}</p>
// // // // // // // // // //                 <p>🌐 {renderCompanyWebsite(job.companyWebsite)}</p>

// // // // // // // // // //                 <button
// // // // // // // // // //                   onClick={() => removeSavedJob(job.id)}
// // // // // // // // // //                   style={{
// // // // // // // // // //                     padding: "6px 12px",
// // // // // // // // // //                     background: "#e67e22",
// // // // // // // // // //                     color: "white",
// // // // // // // // // //                     border: "none",
// // // // // // // // // //                     borderRadius: "5px",
// // // // // // // // // //                   }}
// // // // // // // // // //                 >
// // // // // // // // // //                   Remove
// // // // // // // // // //                 </button>
// // // // // // // // // //               </div>
// // // // // // // // // //             ))
// // // // // // // // // //           )}
// // // // // // // // // //         </div>
// // // // // // // // // //       )}
// // // // // // // // // //     </div>
// // // // // // // // // //   );
// // // // // // // // // // }







// // // // // // // // // import React, { useEffect, useState } from "react";

// // // // // // // // // export default function SeekerDashboard({ user }) {
// // // // // // // // //   const [jobs, setJobs] = useState([]);
// // // // // // // // //   const [applications, setApplications] = useState([]);
// // // // // // // // //   const [savedJobs, setSavedJobs] = useState([]);

// // // // // // // // //   useEffect(() => {
// // // // // // // // //     const fetchJobs = async () => {
// // // // // // // // //       try {
// // // // // // // // //         const res = await fetch("http://localhost:5000/api/jobs");
// // // // // // // // //         const data = await res.json();
// // // // // // // // //         setJobs(data);
// // // // // // // // //       } catch (err) {
// // // // // // // // //         console.error("Error fetching jobs:", err);
// // // // // // // // //       }
// // // // // // // // //     };

// // // // // // // // //     fetchJobs();
// // // // // // // // //   }, []);

// // // // // // // // //   const applyForJob = async (jobId) => {
// // // // // // // // //     try {
// // // // // // // // //       const res = await fetch("http://localhost:5000/api/applications", {
// // // // // // // // //         method: "POST",
// // // // // // // // //         headers: { "Content-Type": "application/json" },
// // // // // // // // //         body: JSON.stringify({ jobId, seekerEmail: user?.email }),
// // // // // // // // //       });

// // // // // // // // //       if (res.ok) {
// // // // // // // // //         alert("Applied successfully!");
// // // // // // // // //         const newApp = await res.json();
// // // // // // // // //         setApplications([...applications, newApp]);
// // // // // // // // //       }
// // // // // // // // //     } catch (err) {
// // // // // // // // //       console.error("Error applying:", err);
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   const saveJob = (job) => {
// // // // // // // // //     if (savedJobs.find((saved) => saved._id === job._id)) return;
// // // // // // // // //     setSavedJobs([...savedJobs, job]);
// // // // // // // // //   };

// // // // // // // // //   const removeSavedJob = (id) => {
// // // // // // // // //     setSavedJobs(savedJobs.filter((j) => j._id !== id));
// // // // // // // // //   };

// // // // // // // // //   return (
// // // // // // // // //     <div className="container mt-4">
// // // // // // // // //       <h2>Seeker Dashboard</h2>

// // // // // // // // //       <h4 className="mt-4">Available Jobs</h4>
// // // // // // // // //       <div className="row">
// // // // // // // // //         {jobs.map((job) => (
// // // // // // // // //           <div key={job._id} className="col-md-4 mb-3">
// // // // // // // // //             <div className="card p-3">
// // // // // // // // //               <h5>{job.title}</h5>
// // // // // // // // //               <p>{job.companyName}</p>
// // // // // // // // //               <p>{job.location}</p>
// // // // // // // // //               <button
// // // // // // // // //                 className="btn btn-success btn-sm"
// // // // // // // // //                 onClick={() => applyForJob(job._id)}
// // // // // // // // //               >
// // // // // // // // //                 Apply
// // // // // // // // //               </button>
// // // // // // // // //               <button
// // // // // // // // //                 className="btn btn-outline-primary btn-sm ms-2"
// // // // // // // // //                 onClick={() => saveJob(job)}
// // // // // // // // //               >
// // // // // // // // //                 Save
// // // // // // // // //               </button>
// // // // // // // // //             </div>
// // // // // // // // //           </div>
// // // // // // // // //         ))}
// // // // // // // // //       </div>

// // // // // // // // //       <h4 className="mt-4">Saved Jobs</h4>
// // // // // // // // //       <ul className="list-group">
// // // // // // // // //         {savedJobs.map((job) => (
// // // // // // // // //           <li key={job._id} className="list-group-item d-flex justify-content-between">
// // // // // // // // //             {job.title} - {job.companyName}
// // // // // // // // //             <button
// // // // // // // // //               className="btn btn-danger btn-sm"
// // // // // // // // //               onClick={() => removeSavedJob(job._id)}
// // // // // // // // //             >
// // // // // // // // //               Remove
// // // // // // // // //             </button>
// // // // // // // // //           </li>
// // // // // // // // //         ))}
// // // // // // // // //       </ul>

// // // // // // // // //       <h4 className="mt-4">My Applications</h4>
// // // // // // // // //       <table className="table table-bordered">
// // // // // // // // //         <thead>
// // // // // // // // //           <tr>
// // // // // // // // //             <th>Job</th>
// // // // // // // // //             <th>Status</th>
// // // // // // // // //           </tr>
// // // // // // // // //         </thead>
// // // // // // // // //         <tbody>
// // // // // // // // //           {applications.map((app) => {
// // // // // // // // //             const job = jobs.find((j) => j._id === app.jobId);
// // // // // // // // //             return (
// // // // // // // // //               <tr key={app._id}>
// // // // // // // // //                 <td>{job?.title || "Job deleted"}</td>
// // // // // // // // //                 <td>{app.status}</td>
// // // // // // // // //               </tr>
// // // // // // // // //             );
// // // // // // // // //           })}
// // // // // // // // //         </tbody>
// // // // // // // // //       </table>
// // // // // // // // //     </div>
// // // // // // // // //   );
// // // // // // // // // }
















// // // // // // // // // import React, { useEffect, useState } from "react";

// // // // // // // // // export default function SeekerDashboard() {
// // // // // // // // //   const user = JSON.parse(localStorage.getItem("user"));
// // // // // // // // //   const [tab, setTab] = useState("available");
// // // // // // // // //   const [jobs, setJobs] = useState([]);
// // // // // // // // //   const [saved, setSaved] = useState([]);
// // // // // // // // //   const [applied, setApplied] = useState([]);

// // // // // // // // //   // ✅ Fetch available jobs
// // // // // // // // //   useEffect(() => {
// // // // // // // // //     fetch("http://localhost:5000/api/jobs")
// // // // // // // // //       .then(res => res.json())
// // // // // // // // //       .then(data => setJobs(data))
// // // // // // // // //       .catch(err => console.error("Error fetching jobs:", err));
// // // // // // // // //   }, []);

// // // // // // // // //   // ✅ Fetch saved jobs
// // // // // // // // //   useEffect(() => {
// // // // // // // // //     if (user) {
// // // // // // // // //       fetch(`http://localhost:5000/api/saved?seeker=${user.email}`)
// // // // // // // // //         .then(res => res.json())
// // // // // // // // //         .then(data => setSaved(data))
// // // // // // // // //         .catch(err => console.error("Error fetching saved jobs:", err));
// // // // // // // // //     }
// // // // // // // // //   }, [user]);

// // // // // // // // //   // ✅ Fetch applied jobs
// // // // // // // // //   useEffect(() => {
// // // // // // // // //     if (user) {
// // // // // // // // //       fetch(`http://localhost:5000/api/applications?seeker=${user.email}`)
// // // // // // // // //         .then(res => res.json())
// // // // // // // // //         .then(data => setApplied(data))
// // // // // // // // //         .catch(err => console.error("Error fetching applied jobs:", err));
// // // // // // // // //     }
// // // // // // // // //   }, [user]);

// // // // // // // // //   // ✅ Save a job
// // // // // // // // //   const saveJob = async (jobId) => {
// // // // // // // // //     try {
// // // // // // // // //       const res = await fetch("http://localhost:5000/api/saved", {
// // // // // // // // //         method: "POST",
// // // // // // // // //         headers: { "Content-Type": "application/json" },
// // // // // // // // //         body: JSON.stringify({ jobId, seekerEmail: user.email }),
// // // // // // // // //       });
// // // // // // // // //       if (res.ok) {
// // // // // // // // //         const data = await res.json();
// // // // // // // // //         setSaved([...saved, data]);
// // // // // // // // //         alert("Job saved!");
// // // // // // // // //       }
// // // // // // // // //     } catch (err) {
// // // // // // // // //       console.error("Error saving job:", err);
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   // ✅ Apply to a job
// // // // // // // // //   const applyJob = async (jobId) => {
// // // // // // // // //     try {
// // // // // // // // //       const res = await fetch("http://localhost:5000/api/applications", {
// // // // // // // // //         method: "POST",
// // // // // // // // //         headers: { "Content-Type": "application/json" },
// // // // // // // // //         body: JSON.stringify({ jobId, seekerEmail: user.email }),
// // // // // // // // //       });
// // // // // // // // //       if (res.ok) {
// // // // // // // // //         const data = await res.json();
// // // // // // // // //         setApplied([...applied, data]);
// // // // // // // // //         alert("Applied successfully!");
// // // // // // // // //       }
// // // // // // // // //     } catch (err) {
// // // // // // // // //       console.error("Error applying:", err);
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   // ✅ Job Card Component
// // // // // // // // //   const JobCard = ({ job, isSaved, isApplied }) => (
// // // // // // // // //     <div style={cardStyle}>
// // // // // // // // //       <h3>{job.title}</h3>
// // // // // // // // //       <p><strong>Company:</strong> {job.company}</p>
// // // // // // // // //       <p><strong>Location:</strong> {job.location}</p>
// // // // // // // // //       <p><strong>Salary:</strong> {job.salary}</p>
// // // // // // // // //       <p><strong>Type:</strong> {job.jobType}</p>
// // // // // // // // //       <p><strong>Description:</strong> {job.description}</p>
// // // // // // // // //       <p><strong>Requirements:</strong> {job.requirements}</p>
// // // // // // // // //       <p><strong>Deadline:</strong> {job.deadline}</p>
// // // // // // // // //       <p><a href={job.website} target="_blank" rel="noreferrer">Company Website</a></p>
// // // // // // // // //       <div>
// // // // // // // // //         {!isApplied && (
// // // // // // // // //           <button style={btnPrimary} onClick={() => applyJob(job._id)}>Apply</button>
// // // // // // // // //         )}
// // // // // // // // //         {!isSaved && (
// // // // // // // // //           <button style={btnSecondary} onClick={() => saveJob(job._id)}>Save</button>
// // // // // // // // //         )}
// // // // // // // // //         {isApplied && <span style={statusApplied}>Already Applied</span>}
// // // // // // // // //         {isSaved && <span style={statusSaved}>Saved</span>}
// // // // // // // // //       </div>
// // // // // // // // //     </div>
// // // // // // // // //   );

// // // // // // // // //   return (
// // // // // // // // //     <div style={{ padding: "20px" }}>
// // // // // // // // //       <h2>Seeker Dashboard</h2>
// // // // // // // // //       <p>Welcome, {user.email}</p>

// // // // // // // // //       {/* ✅ Tabs */}
// // // // // // // // //       <div style={{ marginBottom: "20px" }}>
// // // // // // // // //         <button onClick={() => setTab("available")} style={tab === "available" ? tabActive : tabStyle}>Available Jobs</button>
// // // // // // // // //         <button onClick={() => setTab("saved")} style={tab === "saved" ? tabActive : tabStyle}>Saved Jobs</button>
// // // // // // // // //         <button onClick={() => setTab("applied")} style={tab === "applied" ? tabActive : tabStyle}>Applied Jobs</button>
// // // // // // // // //       </div>

// // // // // // // // //       {/* ✅ Available Jobs */}
// // // // // // // // //       {tab === "available" && (
// // // // // // // // //         <div style={gridStyle}>
// // // // // // // // //           {jobs.length > 0 ? (
// // // // // // // // //             jobs.map(job => (
// // // // // // // // //               <JobCard
// // // // // // // // //                 key={job._id}
// // // // // // // // //                 job={job}
// // // // // // // // //                 isSaved={saved.some(s => s.jobId?._id === job._id)}
// // // // // // // // //                 isApplied={applied.some(a => a.jobId?._id === job._id)}
// // // // // // // // //               />
// // // // // // // // //             ))
// // // // // // // // //           ) : (
// // // // // // // // //             <p>No jobs available.</p>
// // // // // // // // //           )}
// // // // // // // // //         </div>
// // // // // // // // //       )}

// // // // // // // // //       {/* ✅ Saved Jobs */}
// // // // // // // // //       {tab === "saved" && (
// // // // // // // // //         <div style={gridStyle}>
// // // // // // // // //           {saved.length > 0 ? (
// // // // // // // // //             saved.map(s => <JobCard key={s._id} job={s.jobId} isSaved={true} isApplied={applied.some(a => a.jobId?._id === s.jobId._id)} />)
// // // // // // // // //           ) : (
// // // // // // // // //             <p>No saved jobs.</p>
// // // // // // // // //           )}
// // // // // // // // //         </div>
// // // // // // // // //       )}

// // // // // // // // //       {/* ✅ Applied Jobs */}
// // // // // // // // //       {tab === "applied" && (
// // // // // // // // //         <div style={gridStyle}>
// // // // // // // // //           {applied.length > 0 ? (
// // // // // // // // //             applied.map(a => <JobCard key={a._id} job={a.jobId} isApplied={true} isSaved={saved.some(s => s.jobId?._id === a.jobId._id)} />)
// // // // // // // // //           ) : (
// // // // // // // // //             <p>No applied jobs.</p>
// // // // // // // // //           )}
// // // // // // // // //         </div>
// // // // // // // // //       )}
// // // // // // // // //     </div>
// // // // // // // // //   );
// // // // // // // // // }

// // // // // // // // // // ✅ Styles
// // // // // // // // // const gridStyle = {
// // // // // // // // //   display: "grid",
// // // // // // // // //   gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
// // // // // // // // //   gap: "20px",
// // // // // // // // // };

// // // // // // // // // const cardStyle = {
// // // // // // // // //   border: "1px solid #ddd",
// // // // // // // // //   borderRadius: "10px",
// // // // // // // // //   padding: "15px",
// // // // // // // // //   background: "#fff",
// // // // // // // // //   boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
// // // // // // // // // };

// // // // // // // // // const tabStyle = {
// // // // // // // // //   padding: "10px 20px",
// // // // // // // // //   cursor: "pointer",
// // // // // // // // //   border: "1px solid #ccc",
// // // // // // // // //   background: "#eee",
// // // // // // // // //   marginRight: "5px",
// // // // // // // // // };

// // // // // // // // // const tabActive = {
// // // // // // // // //   ...tabStyle,
// // // // // // // // //   background: "#fff",
// // // // // // // // //   fontWeight: "bold",
// // // // // // // // // };

// // // // // // // // // const btnPrimary = {
// // // // // // // // //   background: "green",
// // // // // // // // //   color: "white",
// // // // // // // // //   border: "none",
// // // // // // // // //   padding: "8px 12px",
// // // // // // // // //   marginRight: "10px",
// // // // // // // // //   cursor: "pointer",
// // // // // // // // // };

// // // // // // // // // const btnSecondary = {
// // // // // // // // //   background: "blue",
// // // // // // // // //   color: "white",
// // // // // // // // //   border: "none",
// // // // // // // // //   padding: "8px 12px",
// // // // // // // // //   cursor: "pointer",
// // // // // // // // // };

// // // // // // // // // const statusApplied = { color: "green", fontWeight: "bold" };
// // // // // // // // // const statusSaved = { color: "blue", fontWeight: "bold" };



// // // // // // // // // import React, { useEffect, useState } from "react";

// // // // // // // // // export default function SeekerDashboard() {
// // // // // // // // //   const user = JSON.parse(localStorage.getItem("user"));
// // // // // // // // //   const [jobs, setJobs] = useState([]);
// // // // // // // // //   const [applications, setApplications] = useState([]);
// // // // // // // // //   const [activeTab, setActiveTab] = useState("jobs");

// // // // // // // // //   // Fetch all jobs
// // // // // // // // //   useEffect(() => {
// // // // // // // // //     const fetchJobs = async () => {
// // // // // // // // //       try {
// // // // // // // // //         const res = await fetch("http://localhost:5000/api/jobs");
// // // // // // // // //         const data = await res.json();
// // // // // // // // //         setJobs(data);
// // // // // // // // //       } catch (err) {
// // // // // // // // //         console.error("Error fetching jobs:", err);
// // // // // // // // //       }
// // // // // // // // //     };
// // // // // // // // //     fetchJobs();
// // // // // // // // //   }, []);

// // // // // // // // //   // Fetch seeker applications (applied + saved)
// // // // // // // // //   const fetchApplications = async () => {
// // // // // // // // //     if (!user?.email) return;
// // // // // // // // //     try {
// // // // // // // // //       const res = await fetch(`http://localhost:5000/api/applications/seeker/${user.email}`);
// // // // // // // // //       const data = await res.json();
// // // // // // // // //       setApplications(data);
// // // // // // // // //     } catch (err) {
// // // // // // // // //       console.error("Error fetching applications:", err);
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   useEffect(() => {
// // // // // // // // //     fetchApplications();
// // // // // // // // //   }, [user?.email]);

// // // // // // // // //   // Apply Job
// // // // // // // // //   const applyJob = async (jobId) => {
// // // // // // // // //     if (!user?.email) return alert("Login required");
// // // // // // // // //     try {
// // // // // // // // //       const res = await fetch("http://localhost:5000/api/applications/apply", {
// // // // // // // // //         method: "POST",
// // // // // // // // //         headers: { "Content-Type": "application/json" },
// // // // // // // // //         body: JSON.stringify({ jobId, seekerEmail: user.email }),
// // // // // // // // //       });
// // // // // // // // //       const data = await res.json();
// // // // // // // // //       if (res.ok) {
// // // // // // // // //         alert("✅ Applied successfully!");
// // // // // // // // //         fetchApplications(); // refresh
// // // // // // // // //       } else {
// // // // // // // // //         alert(data.message || "Failed to apply");
// // // // // // // // //       }
// // // // // // // // //     } catch (err) {
// // // // // // // // //       console.error("Error applying job:", err);
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   // Save Job
// // // // // // // // //   const saveJob = async (jobId) => {
// // // // // // // // //     if (!user?.email) return alert("Login required");
// // // // // // // // //     try {
// // // // // // // // //       const res = await fetch("http://localhost:5000/api/applications/save", {
// // // // // // // // //         method: "POST",
// // // // // // // // //         headers: { "Content-Type": "application/json" },
// // // // // // // // //         body: JSON.stringify({ jobId, seekerEmail: user.email }),
// // // // // // // // //       });
// // // // // // // // //       const data = await res.json();
// // // // // // // // //       if (res.ok) {
// // // // // // // // //         alert("💾 Job saved!");
// // // // // // // // //         fetchApplications(); // refresh
// // // // // // // // //       } else {
// // // // // // // // //         alert(data.message || "Failed to save job");
// // // // // // // // //       }
// // // // // // // // //     } catch (err) {
// // // // // // // // //       console.error("Error saving job:", err);
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   return (
// // // // // // // // //     <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
// // // // // // // // //       <h2>Seeker Dashboard</h2>
// // // // // // // // //       <p>Welcome, {user?.email}</p>

// // // // // // // // //       {/* Tabs */}
// // // // // // // // //       <div style={{ marginBottom: "20px" }}>
// // // // // // // // //         <button onClick={() => setActiveTab("jobs")} style={activeTab === "jobs" ? tabActive : tabStyle}>
// // // // // // // // //           Available Jobs
// // // // // // // // //         </button>
// // // // // // // // //         <button onClick={() => setActiveTab("applied")} style={activeTab === "applied" ? tabActive : tabStyle}>
// // // // // // // // //           Applied Jobs
// // // // // // // // //         </button>
// // // // // // // // //         <button onClick={() => setActiveTab("saved")} style={activeTab === "saved" ? tabActive : tabStyle}>
// // // // // // // // //           Saved Jobs
// // // // // // // // //         </button>
// // // // // // // // //       </div>

// // // // // // // // //       {/* Available Jobs */}
// // // // // // // // //       {activeTab === "jobs" && (
// // // // // // // // //         <div style={cardGrid}>
// // // // // // // // //           {jobs.map((job) => (
// // // // // // // // //             <div key={job._id} style={cardStyle}>
// // // // // // // // //               <h3>{job.title}</h3>
// // // // // // // // //               <p><b>Company:</b> {job.companyName}</p>
// // // // // // // // //               <p><b>Location:</b> {job.location}</p>
// // // // // // // // //               <p><b>Salary:</b> {job.salary}</p>
// // // // // // // // //               <p><b>Type:</b> {job.jobType}</p>
// // // // // // // // //               <p><b>Description:</b> {job.description}</p>
// // // // // // // // //               <p><b>Requirements:</b> {Array.isArray(job.requirements) ? job.requirements.join(", ") : job.requirements}</p>
// // // // // // // // //               <p><b>Deadline:</b> {job.deadline}</p>
// // // // // // // // //               <p>
// // // // // // // // //           <b>Website:</b>{" "}
// // // // // // // // //           <a href={job.companyWebsite} target="_blank" rel="noreferrer">
// // // // // // // // //             {job.companyWebsite}
// // // // // // // // //           </a>
// // // // // // // // //         </p>
// // // // // // // // //               <button style={btnApply} onClick={() => applyJob(job._id)}>Apply</button>
// // // // // // // // //               <button style={btnSave} onClick={() => saveJob(job._id)}>Save</button>
// // // // // // // // //             </div>
// // // // // // // // //           ))}
// // // // // // // // //         </div>
// // // // // // // // //       )}

// // // // // // // // //       {/* Applied Jobs */}
// // // // // // // // //       {/* Applied Jobs */}
// // // // // // // // // {activeTab === "applied" && (
// // // // // // // // //   <div style={cardGrid}>
// // // // // // // // //     {applications.filter(app => app.status !== "Saved").map(app => (
// // // // // // // // //       <div key={app._id} style={cardStyle}>
// // // // // // // // //         <h3>{app.jobId?.title}</h3>
// // // // // // // // //         <p><b>Company:</b> {app.jobId?.companyName}</p>
// // // // // // // // //         <p><b>Location:</b> {app.jobId?.location}</p>
// // // // // // // // //         <p><b>Salary:</b> {app.jobId?.salary}</p>
// // // // // // // // //         <p><b>Type:</b> {app.jobId?.jobType}</p>
// // // // // // // // //         <p><b>Description:</b> {app.jobId?.description}</p>
// // // // // // // // //         <p>
// // // // // // // // //           <b>Requirements:</b>{" "}
// // // // // // // // //           {Array.isArray(app.jobId?.requirements)
// // // // // // // // //             ? app.jobId?.requirements.join(", ")
// // // // // // // // //             : app.jobId?.requirements}
// // // // // // // // //         </p>
// // // // // // // // //         <p><b>Deadline:</b> {app.jobId?.deadline}</p>
// // // // // // // // //         <p><b>Status:</b> {app.status}</p>
// // // // // // // // //         <p>
// // // // // // // // //           <b>Website:</b>{" "}
// // // // // // // // //           <a href={app.jobId?.companyWebsite} target="_blank" rel="noreferrer">
// // // // // // // // //             {app.jobId?.companyWebsite}
// // // // // // // // //           </a>
// // // // // // // // //         </p>
// // // // // // // // //       </div>
// // // // // // // // //     ))}
// // // // // // // // //   </div>
// // // // // // // // // )}

// // // // // // // // //       {/* Saved Jobs */}
// // // // // // // // //       {activeTab === "saved" && (
// // // // // // // // //         <div style={cardGrid}>
// // // // // // // // //           {applications.filter(app => app.status === "Saved").map(app => (
// // // // // // // // //             <div key={app._id} style={cardStyle}>
// // // // // // // // //               <h3>{app.jobId?.title}</h3>
// // // // // // // // //               <p><b>Company:</b> {app.jobId?.company}</p>
// // // // // // // // //               <p>Saved</p>
// // // // // // // // //             </div>
// // // // // // // // //           ))}
// // // // // // // // //         </div>
// // // // // // // // //       )}
// // // // // // // // //     </div>
// // // // // // // // //   );
// // // // // // // // // }

// // // // // // // // // // CSS
// // // // // // // // // const cardGrid = {
// // // // // // // // //   display: "grid",
// // // // // // // // //   gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
// // // // // // // // //   gap: "20px",
// // // // // // // // // };
// // // // // // // // // const cardStyle = {
// // // // // // // // //   border: "1px solid #ddd",
// // // // // // // // //   padding: "20px",
// // // // // // // // //   borderRadius: "10px",
// // // // // // // // //   boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
// // // // // // // // // };
// // // // // // // // // const tabStyle = { padding: "10px 20px", cursor: "pointer", marginRight: "5px" };
// // // // // // // // // const tabActive = { ...tabStyle, background: "#007bff", color: "white", fontWeight: "bold" };
// // // // // // // // // const btnApply = { background: "green", color: "white", border: "none", padding: "8px 12px", marginRight: "8px", cursor: "pointer" };
// // // // // // // // // const btnSave = { background: "orange", color: "white", border: "none", padding: "8px 12px", cursor: "pointer" };


















// // // // // // import React, { useEffect, useState } from "react";

// // // // // // export default function SeekerDashboard() {
// // // // // //   const user = JSON.parse(localStorage.getItem("user"));
// // // // // //   const [jobs, setJobs] = useState([]);
// // // // // //   const [applications, setApplications] = useState([]);
// // // // // //   const [activeTab, setActiveTab] = useState("jobs");

// // // // // //   // Fetch all jobs
// // // // // //   useEffect(() => {
// // // // // //     const fetchJobs = async () => {
// // // // // //       try {
// // // // // //         const res = await fetch("http://localhost:5000/api/jobs");
// // // // // //         const data = await res.json();
// // // // // //         setJobs(data);
// // // // // //       } catch (err) {
// // // // // //         console.error("Error fetching jobs:", err);
// // // // // //       }
// // // // // //     };
// // // // // //     fetchJobs();
// // // // // //   }, []);

// // // // // //   // Fetch seeker applications (applied + saved)
// // // // // //   const fetchApplications = async () => {
// // // // // //     if (!user?.email) return;
// // // // // //     try {
// // // // // //       const res = await fetch(`http://localhost:5000/api/applications/seeker/${user.email}`);
// // // // // //       const data = await res.json();
// // // // // //       setApplications(data);
// // // // // //     } catch (err) {
// // // // // //       console.error("Error fetching applications:", err);
// // // // // //     }
// // // // // //   };

// // // // // //   useEffect(() => {
// // // // // //     fetchApplications();
// // // // // //   }, [user?.email]);

// // // // // //   // Apply Job
// // // // // //   const applyJob = async (jobId) => {
// // // // // //     if (!user?.email) return alert("Login required");
// // // // // //     try {
// // // // // //       const res = await fetch("http://localhost:5000/api/applications/apply", {
// // // // // //         method: "POST",
// // // // // //         headers: { "Content-Type": "application/json" },
// // // // // //         body: JSON.stringify({ jobId, seekerEmail: user.email }),
// // // // // //       });
// // // // // //       const data = await res.json();
// // // // // //       if (res.ok) {
// // // // // //         alert("✅ Applied successfully!");
// // // // // //         fetchApplications(); // refresh
// // // // // //       } else {
// // // // // //         alert(data.message || "Failed to apply");
// // // // // //       }
// // // // // //     } catch (err) {
// // // // // //       console.error("Error applying job:", err);
// // // // // //     }
// // // // // //   };

// // // // // //   // Save Job
// // // // // //   const saveJob = async (jobId) => {
// // // // // //     if (!user?.email) return alert("Login required");
// // // // // //     try {
// // // // // //       const res = await fetch("http://localhost:5000/api/applications/save", {
// // // // // //         method: "POST",
// // // // // //         headers: { "Content-Type": "application/json" },
// // // // // //         body: JSON.stringify({ jobId, seekerEmail: user.email }),
// // // // // //       });
// // // // // //       const data = await res.json();
// // // // // //       if (res.ok) {
// // // // // //         alert("💾 Job saved!");
// // // // // //         fetchApplications(); // refresh
// // // // // //       } else {
// // // // // //         alert(data.message || "Failed to save job");
// // // // // //       }
// // // // // //     } catch (err) {
// // // // // //       console.error("Error saving job:", err);
// // // // // //     }
// // // // // //   };

// // // // // //   return (
// // // // // //     <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
// // // // // //       <h2>Seeker Dashboard</h2>
// // // // // //       <p>Welcome, {user?.email}</p>

// // // // // //       {/* Tabs */}
// // // // // //       <div style={{ marginBottom: "20px" }}>
// // // // // //         <button onClick={() => setActiveTab("jobs")} style={activeTab === "jobs" ? tabActive : tabStyle}>
// // // // // //           Available Jobs
// // // // // //         </button>
// // // // // //         <button onClick={() => setActiveTab("applied")} style={activeTab === "applied" ? tabActive : tabStyle}>
// // // // // //           Applied Jobs
// // // // // //         </button>
// // // // // //         <button onClick={() => setActiveTab("saved")} style={activeTab === "saved" ? tabActive : tabStyle}>
// // // // // //           Saved Jobs
// // // // // //         </button>
// // // // // //       </div>

// // // // // //       {/* Available Jobs */}
// // // // // //       {activeTab === "jobs" && (
// // // // // //         <div style={cardGrid}>
// // // // // //           {jobs.map((job) => (
// // // // // //             <div key={job._id} style={cardStyle}>
// // // // // //               <h3>{job.title}</h3>
// // // // // //               <p><b>Company:</b> {job.companyName}</p>
// // // // // //               <p><b>Location:</b> {job.location}</p>
// // // // // //               <p><b>Salary:</b> {job.salary}</p>
// // // // // //               <p><b>Type:</b> {job.jobType}</p>
// // // // // //               <p><b>Description:</b> {job.description}</p>
// // // // // //               <p><b>Requirements:</b> {Array.isArray(job.requirements) ? job.requirements.join(", ") : job.requirements}</p>
// // // // // //               <p><b>Deadline:</b> {job.deadline}</p>
// // // // // //               <p>
// // // // // //                 <b>Website:</b>{" "}
// // // // // //                 <a href={job.companyWebsite} target="_blank" rel="noreferrer">
// // // // // //                   {job.companyWebsite}
// // // // // //                 </a>
// // // // // //               </p>
// // // // // //               <button style={btnApply} onClick={() => applyJob(job._id)}>Apply</button>
// // // // // //               <button style={btnSave} onClick={() => saveJob(job._id)}>Save</button>
// // // // // //             </div>
// // // // // //           ))}
// // // // // //         </div>
// // // // // //       )}

// // // // // //       {/* Applied Jobs */}
// // // // // //       {activeTab === "applied" && (
// // // // // //         <div style={cardGrid}>
// // // // // //           {applications.filter(app => app.status !== "Saved").map(app => (
// // // // // //             <div key={app._id} style={cardStyle}>
// // // // // //               <h3>{app.jobId?.title}</h3>
// // // // // //               <p><b>Company:</b> {app.jobId?.companyName}</p>
// // // // // //               <p><b>Location:</b> {app.jobId?.location}</p>
// // // // // //               <p><b>Salary:</b> {app.jobId?.salary}</p>
// // // // // //               <p><b>Type:</b> {app.jobId?.jobType}</p>
// // // // // //               <p><b>Description:</b> {app.jobId?.description}</p>
// // // // // //               <p>
// // // // // //                 <b>Requirements:</b>{" "}
// // // // // //                 {Array.isArray(app.jobId?.requirements)
// // // // // //                   ? app.jobId?.requirements.join(", ")
// // // // // //                   : app.jobId?.requirements}
// // // // // //               </p>
// // // // // //               <p><b>Deadline:</b> {app.jobId?.deadline}</p>
// // // // // //               <p><b>Status:</b> {app.status}</p>
// // // // // //               <p>
// // // // // //                 <b>Website:</b>{" "}
// // // // // //                 <a href={app.jobId?.companyWebsite} target="_blank" rel="noreferrer">
// // // // // //                   {app.jobId?.companyWebsite}
// // // // // //                 </a>
// // // // // //               </p>
// // // // // //             </div>
// // // // // //           ))}
// // // // // //         </div>
// // // // // //       )}

// // // // // //       {/* Saved Jobs */}
// // // // // //       {activeTab === "saved" && (
// // // // // //         <div style={cardGrid}>
// // // // // //           {applications.filter(app => app.status === "Saved").map(app => (
// // // // // //             <div key={app._id} style={cardStyle}>
// // // // // //               <h3>{app.jobId?.title}</h3>
// // // // // //               <p><b>Company:</b> {app.jobId?.companyName}</p>
// // // // // //               <p><b>Location:</b> {app.jobId?.location}</p>
// // // // // //               <p><b>Salary:</b> {app.jobId?.salary}</p>
// // // // // //               <p><b>Type:</b> {app.jobId?.jobType}</p>
// // // // // //               <p><b>Description:</b> {app.jobId?.description}</p>
// // // // // //               <p>
// // // // // //                 <b>Requirements:</b>{" "}
// // // // // //                 {Array.isArray(app.jobId?.requirements)
// // // // // //                   ? app.jobId?.requirements.join(", ")
// // // // // //                   : app.jobId?.requirements}
// // // // // //               </p>
// // // // // //               <p><b>Deadline:</b> {app.jobId?.deadline}</p>
// // // // // //               <p><b>Status:</b> {app.status}</p>
// // // // // //               <p>
// // // // // //                 <b>Website:</b>{" "}
// // // // // //                 <a href={app.jobId?.companyWebsite} target="_blank" rel="noreferrer">
// // // // // //                   {app.jobId?.companyWebsite}
// // // // // //                 </a>
// // // // // //               </p>
// // // // // //             </div>
// // // // // //           ))}
// // // // // //         </div>
// // // // // //       )}
// // // // // //     </div>
// // // // // //   );
// // // // // // }

// // // // // // // CSS
// // // // // // const cardGrid = {
// // // // // //   display: "grid",
// // // // // //   gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
// // // // // //   gap: "20px",
// // // // // // };
// // // // // // const cardStyle = {
// // // // // //   border: "1px solid #ddd",
// // // // // //   padding: "20px",
// // // // // //   borderRadius: "10px",
// // // // // //   boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
// // // // // // };
// // // // // // const tabStyle = { padding: "10px 20px", cursor: "pointer", marginRight: "5px" };
// // // // // // const tabActive = { ...tabStyle, background: "#007bff", color: "white", fontWeight: "bold" };
// // // // // // const btnApply = { background: "green", color: "white", border: "none", padding: "8px 12px", marginRight: "8px", cursor: "pointer" };
// // // // // // const btnSave = { background: "orange", color: "white", border: "none", padding: "8px 12px", cursor: "pointer" };



// // // // // import React, { useEffect, useState } from "react";
// // // // // import axios from "axios";

// // // // // export default function SeekerDashboard() {
// // // // //   const [activeTab, setActiveTab] = useState("available");
// // // // //   const [jobs, setJobs] = useState([]);
// // // // //   const [appliedJobs, setAppliedJobs] = useState([]);
// // // // //   const [savedJobs, setSavedJobs] = useState([]);
// // // // //   const [seeker, setSeeker] = useState(null);

// // // // //   // ✅ Fetch seeker details
// // // // //   useEffect(() => {
// // // // //     const fetchUser = async () => {
// // // // //       try {
// // // // //         const token = localStorage.getItem("token");
// // // // //         const res = await axios.get("http://localhost:5000/api/auth/me", {
// // // // //           headers: { Authorization: `Bearer ${token}` },
// // // // //         });
// // // // //         setSeeker(res.data);
// // // // //       } catch (err) {
// // // // //         console.error("❌ Fetch user error:", err);
// // // // //       }
// // // // //     };
// // // // //     fetchUser();
// // // // //   }, []);

// // // // //   // ✅ Fetch jobs
// // // // //   useEffect(() => {
// // // // //     axios.get("http://localhost:5000/api/jobs")
// // // // //       .then(res => setJobs(res.data))
// // // // //       .catch(err => console.error(err));
// // // // //   }, []);

// // // // //   // ✅ Fetch applications
// // // // //   const fetchApplications = async () => {
// // // // //     if (seeker?.email) {
// // // // //       try {
// // // // //         const res = await axios.get(`http://localhost:5000/api/applications/seeker/${seeker.email}`);
// // // // //         setAppliedJobs(res.data.filter(app => app.status === "Applied"));
// // // // //         setSavedJobs(res.data.filter(app => app.status === "Saved"));
// // // // //       } catch (err) {
// // // // //         console.error(err);
// // // // //       }
// // // // //     }
// // // // //   };

// // // // //   useEffect(() => {
// // // // //     fetchApplications();
// // // // //   }, [seeker]);

// // // // //   // ✅ Handle Apply
// // // // //   // ✅ Handle Apply
// // // // // const handleApply = async (jobId) => {
// // // // //   try {
// // // // //     await axios.post("http://localhost:5000/api/applications/apply", {
// // // // //       jobId,
// // // // //       seekerEmail: seeker.email,
// // // // //     });
// // // // //     fetchApplications(); // refresh applied jobs
// // // // //   } catch (err) {
// // // // //     console.error("Apply failed:", err.response?.data || err.message);
// // // // //   }
// // // // // };

// // // // // // ✅ Handle Save
// // // // // const handleSave = async (jobId) => {
// // // // //   try {
// // // // //     await axios.post("http://localhost:5000/api/applications/save", {
// // // // //       jobId,
// // // // //       seekerEmail: seeker.email,
// // // // //     });
// // // // //     fetchApplications(); // refresh saved jobs
// // // // //   } catch (err) {
// // // // //     console.error("Save failed:", err.response?.data || err.message);
// // // // //   }
// // // // // };

// // // // //   const cardGrid = {
// // // // //     display: "grid",
// // // // //     gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
// // // // //     gap: "20px",
// // // // //     marginTop: "20px",
// // // // //   };

// // // // //   const cardStyle = {
// // // // //     border: "1px solid #ddd",
// // // // //     padding: "15px",
// // // // //     borderRadius: "10px",
// // // // //     boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
// // // // //     background: "#fff",
// // // // //   };

// // // // //   const buttonStyle = {
// // // // //     marginRight: "10px",
// // // // //     padding: "5px 10px",
// // // // //     border: "none",
// // // // //     borderRadius: "5px",
// // // // //     cursor: "pointer",
// // // // //   };

// // // // //   return (
// // // // //     <div style={{ padding: "20px" }}>
// // // // //       <h2>Seeker Dashboard</h2>
// // // // //       <p>Welcome, {seeker?.email}</p>

// // // // //       {/* Tabs */}
// // // // //       <div style={{ marginBottom: "20px" }}>
// // // // //         <button onClick={() => setActiveTab("available")}
// // // // //           style={{ background: activeTab === "available" ? "blue" : "white", color: activeTab === "available" ? "white" : "black", marginRight: "10px" }}>
// // // // //           Available Jobs
// // // // //         </button>
// // // // //         <button onClick={() => setActiveTab("applied")}
// // // // //           style={{ background: activeTab === "applied" ? "blue" : "white", color: activeTab === "applied" ? "white" : "black", marginRight: "10px" }}>
// // // // //           Applied Jobs
// // // // //         </button>
// // // // //         <button onClick={() => setActiveTab("saved")}
// // // // //           style={{ background: activeTab === "saved" ? "blue" : "white", color: activeTab === "saved" ? "white" : "black" }}>
// // // // //           Saved Jobs
// // // // //         </button>
// // // // //       </div>

// // // // //       {/* Available Jobs */}
// // // // //       {activeTab === "available" && (
// // // // //         <div style={cardGrid}>
// // // // //           {jobs.map(job => (
// // // // //             <div key={job._id} style={cardStyle}>
// // // // //               <h3>{job.title}</h3>
// // // // //               <p><b>Company:</b> {job.companyName}</p>
// // // // //               <p><b>Location:</b> {job.location}</p>
// // // // //               <p><b>Salary:</b> {job.salary}</p>
// // // // //               <p><b>Type:</b> {job.jobType}</p>
// // // // //               <p><b>Description:</b> {job.description}</p>
// // // // //               <p><b>Requirements:</b> {Array.isArray(job.requirements) ? job.requirements.join(", ") : job.requirements}</p>
// // // // //               <p><b>Deadline:</b> {job.deadline}</p>
// // // // //               <p><b>Website:</b> <a href={job.companyWebsite} target="_blank" rel="noreferrer">{job.companyWebsite}</a></p>

// // // // //               {/* Apply & Save Buttons */}
// // // // //               <div style={{ marginTop: "10px" }}>
// // // // //                 <button
// // // // //                   style={{ ...buttonStyle, background: "green", color: "white" }}
// // // // //                   onClick={() => handleApply(job._id)}
// // // // //                 >
// // // // //                   Apply
// // // // //                 </button>
// // // // //                 <button
// // // // //                   style={{ ...buttonStyle, background: "orange", color: "white" }}
// // // // //                   onClick={() => handleSave(job._id)}
// // // // //                 >
// // // // //                   Save
// // // // //                 </button>
// // // // //               </div>
// // // // //             </div>
// // // // //           ))}
// // // // //         </div>
// // // // //       )}

// // // // //       {/* Applied Jobs */}
// // // // //       {activeTab === "applied" && (
// // // // //         <div style={cardGrid}>
// // // // //           {appliedJobs.map(app => (
// // // // //             <div key={app._id} style={cardStyle}>
// // // // //               <h3>{app.jobId?.title}</h3>
// // // // //               <p><b>Company:</b> {app.jobId?.companyName}</p>
// // // // //               <p><b>Location:</b> {app.jobId?.location}</p>
// // // // //               <p><b>Salary:</b> {app.jobId?.salary}</p>
// // // // //               <p><b>Type:</b> {app.jobId?.jobType}</p>
// // // // //               <p><b>Description:</b> {app.jobId?.description}</p>
// // // // //               <p><b>Requirements:</b> {Array.isArray(app.jobId?.requirements) ? app.jobId?.requirements.join(", ") : app.jobId?.requirements}</p>
// // // // //               <p><b>Deadline:</b> {app.jobId?.deadline}</p>
// // // // //               <p><b>Status:</b> {app.status}</p>
// // // // //               <p><b>Website:</b> <a href={app.jobId?.companyWebsite} target="_blank" rel="noreferrer">{app.jobId?.companyWebsite}</a></p>
// // // // //             </div>
// // // // //           ))}
// // // // //         </div>
// // // // //       )}

// // // // //       {/* Saved Jobs */}
// // // // //       {activeTab === "saved" && (
// // // // //         <div style={cardGrid}>
// // // // //           {savedJobs.map(app => (
// // // // //             <div key={app._id} style={cardStyle}>
// // // // //               <h3>{app.jobId?.title}</h3>
// // // // //               <p><b>Company:</b> {app.jobId?.companyName}</p>
// // // // //               <p><b>Location:</b> {app.jobId?.location}</p>
// // // // //               <p><b>Salary:</b> {app.jobId?.salary}</p>
// // // // //               <p><b>Type:</b> {app.jobId?.jobType}</p>
// // // // //               <p><b>Description:</b> {app.jobId?.description}</p>
// // // // //               <p><b>Requirements:</b> {Array.isArray(app.jobId?.requirements) ? app.jobId?.requirements.join(", ") : app.jobId?.requirements}</p>
// // // // //               <p><b>Deadline:</b> {app.jobId?.deadline}</p>
// // // // //               <p><b>Status:</b> {app.status}</p>
// // // // //               <p><b>Website:</b> <a href={app.jobId?.companyWebsite} target="_blank" rel="noreferrer">{app.jobId?.companyWebsite}</a></p>
// // // // //             </div>
// // // // //           ))}
// // // // //         </div>
// // // // //       )}
// // // // //     </div>
// // // // //   );
// // // // // }





// // // // // import React, { useEffect, useState } from "react";
// // // // // import axios from "axios";

// // // // // export default function SeekerDashboard() {
// // // // //   const [activeTab, setActiveTab] = useState("available");
// // // // //   const [jobs, setJobs] = useState([]);
// // // // //   const [appliedJobs, setAppliedJobs] = useState([]);
// // // // //   const [savedJobs, setSavedJobs] = useState([]);
// // // // //   const [seeker, setSeeker] = useState(null);

// // // // //   // ✅ Fetch seeker details
// // // // //   useEffect(() => {
// // // // //     const fetchUser = async () => {
// // // // //       try {
// // // // //         const token = localStorage.getItem("token");
// // // // //         const res = await axios.get("http://localhost:5000/api/auth/me", {
// // // // //           headers: { Authorization: `Bearer ${token}` },
// // // // //         });
// // // // //         setSeeker(res.data);
// // // // //       } catch (err) {
// // // // //         console.error("❌ Fetch user error:", err);
// // // // //       }
// // // // //     };
// // // // //     fetchUser();
// // // // //   }, []);

// // // // //   // ✅ Fetch jobs
// // // // //   useEffect(() => {
// // // // //     axios.get("http://localhost:5000/api/jobs")
// // // // //       .then(res => setJobs(res.data))
// // // // //       .catch(err => console.error(err));
// // // // //   }, []);

// // // // //   // ✅ Fetch applications
// // // // //   const fetchApplications = async () => {
// // // // //     if (seeker?._id) {
// // // // //       try {
// // // // //         const res = await axios.get(`http://localhost:5000/api/applications/seeker/${seeker._id}`);
// // // // //         setAppliedJobs(res.data.filter(app => app.status === "Applied"));
// // // // //         setSavedJobs(res.data.filter(app => app.status === "Saved"));
// // // // //       } catch (err) {
// // // // //         console.error(err);
// // // // //       }
// // // // //     }
// // // // //   };

// // // // //   useEffect(() => {
// // // // //     fetchApplications();
// // // // //   }, [seeker]);

// // // // //   // ✅ Handle Apply
// // // // //   const handleApply = async (jobId) => {
// // // // //     try {
// // // // //       await axios.post("http://localhost:5000/api/applications/apply", {
// // // // //         jobId,
// // // // //         seekerId: seeker._id,
// // // // //       });
// // // // //       fetchApplications();
// // // // //     } catch (err) {
// // // // //       console.error("Apply failed:", err.response?.data || err.message);
// // // // //     }
// // // // //   };

// // // // //   // ✅ Handle Save
// // // // //   const handleSave = async (jobId) => {
// // // // //     try {
// // // // //       await axios.post("http://localhost:5000/api/applications/save", {
// // // // //         jobId,
// // // // //         seekerId: seeker._id,
// // // // //       });
// // // // //       fetchApplications();
// // // // //     } catch (err) {
// // // // //       console.error("Save failed:", err.response?.data || err.message);
// // // // //     }
// // // // //   };

// // // // //   const cardGrid = {
// // // // //     display: "grid",
// // // // //     gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
// // // // //     gap: "20px",
// // // // //     marginTop: "20px",
// // // // //   };

// // // // //   const cardStyle = {
// // // // //     border: "1px solid #ddd",
// // // // //     padding: "15px",
// // // // //     borderRadius: "10px",
// // // // //     boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
// // // // //     background: "#fff",
// // // // //   };

// // // // //   const buttonStyle = {
// // // // //     marginRight: "10px",
// // // // //     padding: "5px 10px",
// // // // //     border: "none",
// // // // //     borderRadius: "5px",
// // // // //     cursor: "pointer",
// // // // //   };

// // // // //   return (
// // // // //     <div style={{ padding: "20px" }}>
// // // // //       <h2>Seeker Dashboard</h2>
// // // // //       <p>Welcome, {seeker?.email}</p>

// // // // //       {/* Tabs */}
// // // // //       <div style={{ marginBottom: "20px" }}>
// // // // //         <button onClick={() => setActiveTab("available")}
// // // // //           style={{ background: activeTab === "available" ? "blue" : "white", color: activeTab === "available" ? "white" : "black", marginRight: "10px" }}>
// // // // //           Available Jobs
// // // // //         </button>
// // // // //         <button onClick={() => setActiveTab("applied")}
// // // // //           style={{ background: activeTab === "applied" ? "blue" : "white", color: activeTab === "applied" ? "white" : "black", marginRight: "10px" }}>
// // // // //           Applied Jobs
// // // // //         </button>
// // // // //         <button onClick={() => setActiveTab("saved")}
// // // // //           style={{ background: activeTab === "saved" ? "blue" : "white", color: activeTab === "saved" ? "white" : "black" }}>
// // // // //           Saved Jobs
// // // // //         </button>
// // // // //       </div>

// // // // //       {/* Available Jobs */}
// // // // //       {activeTab === "available" && (
// // // // //         <div style={cardGrid}>
// // // // //           {jobs.map(job => (
// // // // //             <div key={job._id} style={cardStyle}>
// // // // //               <h3>{job.title}</h3>
// // // // //               <p><b>Company:</b> {job.companyName}</p>
// // // // //               <p><b>Location:</b> {job.location}</p>
// // // // //               <p><b>Salary:</b> {job.salary}</p>
// // // // //               <p><b>Type:</b> {job.jobType}</p>
// // // // //               <p><b>Description:</b> {job.description}</p>
// // // // //               <p><b>Requirements:</b> {Array.isArray(job.requirements) ? job.requirements.join(", ") : job.requirements}</p>
// // // // //               <p><b>Deadline:</b> {job.deadline}</p>
// // // // //               <p><b>Website:</b> <a href={job.companyWebsite} target="_blank" rel="noreferrer">{job.companyWebsite}</a></p>

// // // // //               <div style={{ marginTop: "10px" }}>
// // // // //                 <button
// // // // //                   style={{ ...buttonStyle, background: "green", color: "white" }}
// // // // //                   onClick={() => handleApply(job._id)}
// // // // //                 >
// // // // //                   Apply
// // // // //                 </button>
// // // // //                 <button
// // // // //                   style={{ ...buttonStyle, background: "orange", color: "white" }}
// // // // //                   onClick={() => handleSave(job._id)}
// // // // //                 >
// // // // //                   Save
// // // // //                 </button>
// // // // //               </div>
// // // // //             </div>
// // // // //           ))}
// // // // //         </div>
// // // // //       )}

// // // // //       {/* Applied Jobs */}
// // // // //       {activeTab === "applied" && (
// // // // //         <div style={cardGrid}>
// // // // //           {appliedJobs.map(app => (
// // // // //             <div key={app._id} style={cardStyle}>
// // // // //               <h3>{app.jobId?.title}</h3>
// // // // //               <p><b>Company:</b> {app.jobId?.companyName}</p>
// // // // //               <p><b>Location:</b> {app.jobId?.location}</p>
// // // // //               <p><b>Salary:</b> {app.jobId?.salary}</p>
// // // // //               <p><b>Type:</b> {app.jobId?.jobType}</p>
// // // // //               <p><b>Description:</b> {app.jobId?.description}</p>
// // // // //               <p><b>Requirements:</b> {Array.isArray(app.jobId?.requirements) ? app.jobId?.requirements.join(", ") : app.jobId?.requirements}</p>
// // // // //               <p><b>Deadline:</b> {app.jobId?.deadline}</p>
// // // // //               <p><b>Status:</b> {app.status}</p>
// // // // //               <p><b>Website:</b> <a href={app.jobId?.companyWebsite} target="_blank" rel="noreferrer">{app.jobId?.companyWebsite}</a></p>
// // // // //             </div>
// // // // //           ))}
// // // // //         </div>
// // // // //       )}

// // // // //       {/* Saved Jobs */}
// // // // //       {activeTab === "saved" && (
// // // // //         <div style={cardGrid}>
// // // // //           {savedJobs.map(app => (
// // // // //             <div key={app._id} style={cardStyle}>
// // // // //               <h3>{app.jobId?.title}</h3>
// // // // //               <p><b>Company:</b> {app.jobId?.companyName}</p>
// // // // //               <p><b>Location:</b> {app.jobId?.location}</p>
// // // // //               <p><b>Salary:</b> {app.jobId?.salary}</p>
// // // // //               <p><b>Type:</b> {app.jobId?.jobType}</p>
// // // // //               <p><b>Description:</b> {app.jobId?.description}</p>
// // // // //               <p><b>Requirements:</b> {Array.isArray(app.jobId?.requirements) ? app.jobId?.requirements.join(", ") : app.jobId?.requirements}</p>
// // // // //               <p><b>Deadline:</b> {app.jobId?.deadline}</p>
// // // // //               <p><b>Status:</b> {app.status}</p>
// // // // //               <p><b>Website:</b> <a href={app.jobId?.companyWebsite} target="_blank" rel="noreferrer">{app.jobId?.companyWebsite}</a></p>
// // // // //             </div>
// // // // //           ))}
// // // // //         </div>
// // // // //       )}
// // // // //     </div>
// // // // //   );
// // // // // }








// // // // import React, { useEffect, useState } from "react";
// // // // import axios from "axios";

// // // // export default function SeekerDashboard() {
// // // //   const [activeTab, setActiveTab] = useState("available");
// // // //   const [jobs, setJobs] = useState([]);
// // // //   const [appliedJobs, setAppliedJobs] = useState([]);
// // // //   const [savedJobs, setSavedJobs] = useState([]);
// // // //   const [seeker, setSeeker] = useState(null);

// // // //   // ✅ Fetch seeker details
// // // //   useEffect(() => {
// // // //     const fetchUser = async () => {
// // // //       try {
// // // //         const token = localStorage.getItem("token");
// // // //         const res = await axios.get("http://localhost:5000/api/auth/me", {
// // // //           headers: { Authorization: `Bearer ${token}` },
// // // //         });
// // // //         setSeeker(res.data);
// // // //       } catch (err) {
// // // //         console.error("❌ Fetch user error:", err);
// // // //       }
// // // //     };
// // // //     fetchUser();
// // // //   }, []);

// // // //   // ✅ Fetch jobs
// // // //   useEffect(() => {
// // // //     axios
// // // //       .get("http://localhost:5000/api/jobs")
// // // //       .then((res) => setJobs(res.data))
// // // //       .catch((err) => console.error(err));
// // // //   }, []);

// // // //   // ✅ Fetch applications
// // // //   const fetchApplications = async () => {
// // // //     if (seeker?._id) {
// // // //       try {
// // // //         const token = localStorage.getItem("token");
// // // //         const res = await axios.get(
// // // //           `http://localhost:5000/api/applications/seeker/${seeker._id}`,
// // // //           { headers: { Authorization: `Bearer ${token}` } }
// // // //         );
// // // //         setAppliedJobs(res.data.filter((app) => app.status === "Applied"));
// // // //         setSavedJobs(res.data.filter((app) => app.status === "Saved"));
// // // //       } catch (err) {
// // // //         console.error(err);
// // // //       }
// // // //     }
// // // //   };

// // // //   useEffect(() => {
// // // //     fetchApplications();
// // // //   }, [seeker]);

// // // //   // ✅ Handle Apply
// // // //   // Apply job
// // // // const handleApply = async (jobId) => {
// // // //   try {
// // // //     await axios.post(
// // // //       "http://localhost:5000/api/applications/apply",
// // // //       { jobId },
// // // //       { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
// // // //     );
// // // //     fetchApplications();
// // // //   } catch (err) {
// // // //     console.error("Apply failed:", err.response?.data || err.message);
// // // //   }
// // // // };

// // // // // Save job
// // // // const handleSave = async (jobId) => {
// // // //   try {
// // // //     await axios.post(
// // // //       "http://localhost:5000/api/applications/save",
// // // //       { jobId },
// // // //       { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
// // // //     );
// // // //     fetchApplications();
// // // //   } catch (err) {
// // // //     console.error("Save failed:", err.response?.data || err.message);
// // // //   }
// // // // };


// // // //   const cardGrid = {
// // // //     display: "grid",
// // // //     gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
// // // //     gap: "20px",
// // // //     marginTop: "20px",
// // // //   };

// // // //   const cardStyle = {
// // // //     border: "1px solid #ddd",
// // // //     padding: "15px",
// // // //     borderRadius: "10px",
// // // //     boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
// // // //     background: "#fff",
// // // //   };

// // // //   const buttonStyle = {
// // // //     marginRight: "10px",
// // // //     padding: "5px 10px",
// // // //     border: "none",
// // // //     borderRadius: "5px",
// // // //     cursor: "pointer",
// // // //   };

// // // //   return (
// // // //     <div style={{ padding: "20px" }}>
// // // //       <h2>Seeker Dashboard</h2>
// // // //       <p>Welcome, {seeker?.email}</p>

// // // //       {/* Tabs */}
// // // //       <div style={{ marginBottom: "20px" }}>
// // // //         <button
// // // //           onClick={() => setActiveTab("available")}
// // // //           style={{
// // // //             background: activeTab === "available" ? "blue" : "white",
// // // //             color: activeTab === "available" ? "white" : "black",
// // // //             marginRight: "10px",
// // // //           }}
// // // //         >
// // // //           Available Jobs
// // // //         </button>
// // // //         <button
// // // //           onClick={() => setActiveTab("applied")}
// // // //           style={{
// // // //             background: activeTab === "applied" ? "blue" : "white",
// // // //             color: activeTab === "applied" ? "white" : "black",
// // // //             marginRight: "10px",
// // // //           }}
// // // //         >
// // // //           Applied Jobs
// // // //         </button>
// // // //         <button
// // // //           onClick={() => setActiveTab("saved")}
// // // //           style={{
// // // //             background: activeTab === "saved" ? "blue" : "white",
// // // //             color: activeTab === "saved" ? "white" : "black",
// // // //           }}
// // // //         >
// // // //           Saved Jobs
// // // //         </button>
// // // //       </div>

// // // //       {/* Available Jobs */}
// // // //       {activeTab === "available" && (
// // // //         <div style={cardGrid}>
// // // //           {jobs.map((job) => (
// // // //             <div key={job._id} style={cardStyle}>
// // // //               <h3>{job.title}</h3>
// // // //               <p>
// // // //                 <b>Company:</b> {job.companyName}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Location:</b> {job.location}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Salary:</b> {job.salary}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Type:</b> {job.jobType}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Description:</b> {job.description}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Requirements:</b>{" "}
// // // //                 {Array.isArray(job.requirements)
// // // //                   ? job.requirements.join(", ")
// // // //                   : job.requirements}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Deadline:</b> {job.deadline}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Website:</b>{" "}
// // // //                 <a href={job.companyWebsite} target="_blank" rel="noreferrer">
// // // //                   {job.companyWebsite}
// // // //                 </a>
// // // //               </p>

// // // //               <div style={{ marginTop: "10px" }}>
// // // //                 <button
// // // //   style={{ ...buttonStyle, background: "green", color: "white" }}
// // // //   onClick={() => handleApply(job._id)}
// // // // >
// // // //   Apply
// // // // </button>

// // // //                 <button
// // // //                   style={{
// // // //                     ...buttonStyle,
// // // //                     background: "orange",
// // // //                     color: "white",
// // // //                   }}
// // // //                   onClick={() => handleSave(job._id)}
// // // //                 >
// // // //                   Save
// // // //                 </button>
// // // //               </div>
// // // //             </div>
// // // //           ))}
// // // //         </div>
// // // //       )}

// // // //       {/* Applied Jobs */}
// // // //       {activeTab === "applied" && (
// // // //         <div style={cardGrid}>
// // // //           {appliedJobs.map((app) => (
// // // //             <div key={app._id} style={cardStyle}>
// // // //               <h3>{app.jobId?.title}</h3>
// // // //               <p>
// // // //                 <b>Company:</b> {app.jobId?.companyName}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Location:</b> {app.jobId?.location}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Salary:</b> {app.jobId?.salary}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Type:</b> {app.jobId?.jobType}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Description:</b> {app.jobId?.description}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Requirements:</b>{" "}
// // // //                 {Array.isArray(app.jobId?.requirements)
// // // //                   ? app.jobId?.requirements.join(", ")
// // // //                   : app.jobId?.requirements}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Deadline:</b> {app.jobId?.deadline}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Status:</b> {app.status}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Website:</b>{" "}
// // // //                 <a href={app.jobId?.companyWebsite} target="_blank" rel="noreferrer">
// // // //                   {app.jobId?.companyWebsite}
// // // //                 </a>
// // // //               </p>
// // // //             </div>
// // // //           ))}
// // // //         </div>
// // // //       )}

// // // //       {/* Saved Jobs */}
// // // //       {activeTab === "saved" && (
// // // //         <div style={cardGrid}>
// // // //           {savedJobs.map((app) => (
// // // //             <div key={app._id} style={cardStyle}>
// // // //               <h3>{app.jobId?.title}</h3>
// // // //               <p>
// // // //                 <b>Company:</b> {app.jobId?.companyName}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Location:</b> {app.jobId?.location}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Salary:</b> {app.jobId?.salary}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Type:</b> {app.jobId?.jobType}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Description:</b> {app.jobId?.description}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Requirements:</b>{" "}
// // // //                 {Array.isArray(app.jobId?.requirements)
// // // //                   ? app.jobId?.requirements.join(", ")
// // // //                   : app.jobId?.requirements}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Deadline:</b> {app.jobId?.deadline}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Status:</b> {app.status}
// // // //               </p>
// // // //               <p>
// // // //                 <b>Website:</b>{" "}
// // // //                 <a href={app.jobId?.companyWebsite} target="_blank" rel="noreferrer">
// // // //                   {app.jobId?.companyWebsite}
// // // //                 </a>
// // // //               </p>
// // // //             </div>
// // // //           ))}
// // // //         </div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // }



// // // //new

// // // // import React, { useEffect, useState } from "react";
// // // // import axios from "axios";

// // // // export default function SeekerDashboard() {
// // // //   const [activeTab, setActiveTab] = useState("available");
// // // //   const [jobs, setJobs] = useState([]);
// // // //   const [appliedJobs, setAppliedJobs] = useState([]);
// // // //   const [savedJobs, setSavedJobs] = useState([]);
// // // //   const [seeker, setSeeker] = useState(null);

// // // //   // ✅ Fetch seeker details
// // // //   useEffect(() => {
// // // //     const fetchUser = async () => {
// // // //       try {
// // // //         const token = localStorage.getItem("token");
// // // //         if (!token) return;
// // // //         const res = await axios.get("http://localhost:5000/api/auth/me", {
// // // //           headers: { Authorization: `Bearer ${token}` },
// // // //         });
// // // //         setSeeker(res.data);
// // // //       } catch (err) {
// // // //         console.error("❌ Fetch user error:", err);
// // // //       }
// // // //     };
// // // //     fetchUser();
// // // //   }, []);

// // // //   // ✅ Fetch all jobs
// // // //   useEffect(() => {
// // // //     axios
// // // //       .get("http://localhost:5000/api/jobs")
// // // //       .then((res) => setJobs(res.data))
// // // //       .catch((err) => console.error("❌ Jobs fetch error:", err));
// // // //   }, []);

// // // //   // ✅ Fetch seeker’s applications
// // // //   const fetchApplications = async () => {
// // // //     if (seeker?._id) {
// // // //       try {
// // // //         const token = localStorage.getItem("token");
// // // //         const res = await axios.get(
// // // //           `http://localhost:5000/api/applications/seeker/${seeker._id}`,
// // // //           { headers: { Authorization: `Bearer ${token}` } }
// // // //         );
// // // //         setAppliedJobs(res.data.filter((app) => app.status === "Applied"));
// // // //         setSavedJobs(res.data.filter((app) => app.status === "Saved"));
// // // //       } catch (err) {
// // // //         console.error("❌ Applications fetch error:", err);
// // // //       }
// // // //     }
// // // //   };

// // // //   useEffect(() => {
// // // //     fetchApplications();
// // // //   }, [seeker]);

// // // //   // ✅ Handle Apply
// // // //   const handleApply = async (jobId) => {
// // // //     try {
// // // //       const token = localStorage.getItem("token");
// // // //       await axios.post(
// // // //         "http://localhost:5000/api/applications/apply",
// // // //         { jobId, seekerId: seeker._id }, // 👈 pass seekerId
// // // //         { headers: { Authorization: `Bearer ${token}` } }
// // // //       );
// // // //       fetchApplications();
// // // //       alert("✅ Applied successfully!");
// // // //     } catch (err) {
// // // //       alert(err.response?.data?.message || "❌ Apply failed");
// // // //       console.error("❌ Apply failed:", err.response?.data || err.message);
// // // //     }
// // // //   };

// // // //   // ✅ Handle Save
// // // //   const handleSave = async (jobId) => {
// // // //     try {
// // // //       const token = localStorage.getItem("token");
// // // //       await axios.post(
// // // //         "http://localhost:5000/api/applications/save",
// // // //         { jobId, seekerId: seeker._id }, // 👈 pass seekerId
// // // //         { headers: { Authorization: `Bearer ${token}` } }
// // // //       );
// // // //       fetchApplications();
// // // //       alert("✅ Saved successfully!");
// // // //     } catch (err) {
// // // //       alert(err.response?.data?.message || "❌ Save failed");
// // // //       console.error("❌ Save failed:", err.response?.data || err.message);
// // // //     }
// // // //   };

// // // //   // ✅ Common styles
// // // //   const cardGrid = {
// // // //     display: "grid",
// // // //     gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
// // // //     gap: "20px",
// // // //     marginTop: "20px",
// // // //   };

// // // //   const cardStyle = {
// // // //     border: "1px solid #ddd",
// // // //     padding: "15px",
// // // //     borderRadius: "10px",
// // // //     boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
// // // //     background: "#fff",
// // // //   };

// // // //   const buttonStyle = {
// // // //     marginRight: "10px",
// // // //     padding: "5px 10px",
// // // //     border: "none",
// // // //     borderRadius: "5px",
// // // //     cursor: "pointer",
// // // //   };

// // // //   return (
// // // //     <div style={{ padding: "20px" }}>
// // // //       <h2>Seeker Dashboard</h2>
// // // //       <p>Welcome, {seeker?.email}</p>

// // // //       {/* Tabs */}
// // // //       <div style={{ marginBottom: "20px" }}>
// // // //         <button
// // // //           onClick={() => setActiveTab("available")}
// // // //           style={{
// // // //             background: activeTab === "available" ? "blue" : "white",
// // // //             color: activeTab === "available" ? "white" : "black",
// // // //             marginRight: "10px",
// // // //           }}
// // // //         >
// // // //           Available Jobs
// // // //         </button>
// // // //         <button
// // // //           onClick={() => setActiveTab("applied")}
// // // //           style={{
// // // //             background: activeTab === "applied" ? "blue" : "white",
// // // //             color: activeTab === "applied" ? "white" : "black",
// // // //             marginRight: "10px",
// // // //           }}
// // // //         >
// // // //           Applied Jobs
// // // //         </button>
// // // //         <button
// // // //           onClick={() => setActiveTab("saved")}
// // // //           style={{
// // // //             background: activeTab === "saved" ? "blue" : "white",
// // // //             color: activeTab === "saved" ? "white" : "black",
// // // //           }}
// // // //         >
// // // //           Saved Jobs
// // // //         </button>
// // // //       </div>

// // // //       {/* Available Jobs */}
// // // //       {activeTab === "available" && (
// // // //         <div style={cardGrid}>
// // // //           {jobs.map((job) => (
// // // //             <div key={job._id} style={cardStyle}>
// // // //               <h3>{job.title}</h3>
// // // //               <p><b>Company:</b> {job.companyName}</p>
// // // //               <p><b>Location:</b> {job.location}</p>
// // // //               <p><b>Salary:</b> {job.salary}</p>
// // // //               <p><b>Type:</b> {job.jobType}</p>
// // // //               <p><b>Description:</b> {job.description}</p>
// // // //               <p>
// // // //                 <b>Requirements:</b>{" "}
// // // //                 {Array.isArray(job.requirements)
// // // //                   ? job.requirements.join(", ")
// // // //                   : job.requirements}
// // // //               </p>
// // // //               <p><b>Deadline:</b> {job.deadline}</p>
// // // //               <p>
// // // //                 <b>Website:</b>{" "}
// // // //                 <a href={job.companyWebsite} target="_blank" rel="noreferrer">
// // // //                   {job.companyWebsite}
// // // //                 </a>
// // // //               </p>

// // // //               <div style={{ marginTop: "10px" }}>
// // // //                 <button
// // // //                   style={{ ...buttonStyle, background: "green", color: "white" }}
// // // //                   onClick={() => handleApply(job._id)}
// // // //                 >
// // // //                   Apply
// // // //                 </button>
// // // //                 <button
// // // //                   style={{ ...buttonStyle, background: "orange", color: "white" }}
// // // //                   onClick={() => handleSave(job._id)}
// // // //                 >
// // // //                   Save
// // // //                 </button>
// // // //               </div>
// // // //             </div>
// // // //           ))}
// // // //         </div>
// // // //       )}

// // // //       {/* Applied Jobs */}
// // // //       {activeTab === "applied" && (
// // // //         <div style={cardGrid}>
// // // //           {appliedJobs.map((app) => (
// // // //             <div key={app._id} style={cardStyle}>
// // // //               <h3>{app.jobId?.title}</h3>
// // // //               <p><b>Company:</b> {app.jobId?.companyName}</p>
// // // //               <p><b>Location:</b> {app.jobId?.location}</p>
// // // //               <p><b>Salary:</b> {app.jobId?.salary}</p>
// // // //               <p><b>Type:</b> {app.jobId?.jobType}</p>
// // // //               <p><b>Description:</b> {app.jobId?.description}</p>
// // // //               <p>
// // // //                 <b>Requirements:</b>{" "}
// // // //                 {Array.isArray(app.jobId?.requirements)
// // // //                   ? app.jobId?.requirements.join(", ")
// // // //                   : app.jobId?.requirements}
// // // //               </p>
// // // //               <p><b>Deadline:</b> {app.jobId?.deadline}</p>
// // // //               <p><b>Status:</b> {app.status}</p>
// // // //               <p>
// // // //                 <b>Website:</b>{" "}
// // // //                 <a href={app.jobId?.companyWebsite} target="_blank" rel="noreferrer">
// // // //                   {app.jobId?.companyWebsite}
// // // //                 </a>
// // // //               </p>
// // // //             </div>
// // // //           ))}
// // // //         </div>
// // // //       )}

// // // //       {/* Saved Jobs */}
// // // //       {activeTab === "saved" && (
// // // //         <div style={cardGrid}>
// // // //           {savedJobs.map((app) => (
// // // //             <div key={app._id} style={cardStyle}>
// // // //               <h3>{app.jobId?.title}</h3>
// // // //               <p><b>Company:</b> {app.jobId?.companyName}</p>
// // // //               <p><b>Location:</b> {app.jobId?.location}</p>
// // // //               <p><b>Salary:</b> {app.jobId?.salary}</p>
// // // //               <p><b>Type:</b> {app.jobId?.jobType}</p>
// // // //               <p><b>Description:</b> {app.jobId?.description}</p>
// // // //               <p>
// // // //                 <b>Requirements:</b>{" "}
// // // //                 {Array.isArray(app.jobId?.requirements)
// // // //                   ? app.jobId?.requirements.join(", ")
// // // //                   : app.jobId?.requirements}
// // // //               </p>
// // // //               <p><b>Deadline:</b> {app.jobId?.deadline}</p>
// // // //               <p><b>Status:</b> {app.status}</p>
// // // //               <p>
// // // //                 <b>Website:</b>{" "}
// // // //                 <a href={app.jobId?.companyWebsite} target="_blank" rel="noreferrer">
// // // //                   {app.jobId?.companyWebsite}
// // // //                 </a>
// // // //               </p>
// // // //             </div>
// // // //           ))}
// // // //         </div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // }

// // // // first before modifying 

// // // // import React, { useEffect, useState } from "react";

// // // // export default function SeekerDashboard() {
// // // //   const user = JSON.parse(localStorage.getItem("user"));
// // // //   const [jobs, setJobs] = useState([]);
// // // //   const [applications, setApplications] = useState([]);
// // // //   const [activeTab, setActiveTab] = useState("jobs");

// // // //   // Fetch all jobs
// // // //   useEffect(() => {
// // // //     const fetchJobs = async () => {
// // // //       try {
// // // //         const res = await fetch("http://localhost:5000/api/jobs");
// // // //         const data = await res.json();
// // // //         setJobs(data);
// // // //       } catch (err) {
// // // //         console.error("Error fetching jobs:", err);
// // // //       }
// // // //     };
// // // //     fetchJobs();
// // // //   }, []);

// // // //   // Fetch seeker applications (applied + saved)
// // // //   const fetchApplications = async () => {
// // // //     if (!user?.email) return;
// // // //     try {
// // // //       const res = await fetch(`http://localhost:5000/api/applications/seeker/${user.email}`);
// // // //       const data = await res.json();
// // // //       setApplications(data);
// // // //     } catch (err) {
// // // //       console.error("Error fetching applications:", err);
// // // //     }
// // // //   };

// // // //   useEffect(() => {
// // // //     fetchApplications();
// // // //   }, [user?.email]);

// // // //   // Apply Job
// // // //   const applyJob = async (jobId) => {
// // // //     if (!user?.email) return alert("Login required");
// // // //     try {
// // // //       const res = await fetch("http://localhost:5000/api/applications/apply", {
// // // //         method: "POST",
// // // //         headers: { "Content-Type": "application/json" },
// // // //         body: JSON.stringify({ jobId, seekerEmail: user.email }),
// // // //       });
// // // //       const data = await res.json();
// // // //       if (res.ok) {
// // // //         alert("✅ Applied successfully!");
// // // //         fetchApplications(); // refresh
// // // //       } else {
// // // //         alert(data.message || "Failed to apply");
// // // //       }
// // // //     } catch (err) {
// // // //       console.error("Error applying job:", err);
// // // //     }
// // // //   };

// // // //   // Save Job
// // // //   const saveJob = async (jobId) => {
// // // //     if (!user?.email) return alert("Login required");
// // // //     try {
// // // //       const res = await fetch("http://localhost:5000/api/applications/save", {
// // // //         method: "POST",
// // // //         headers: { "Content-Type": "application/json" },
// // // //         body: JSON.stringify({ jobId, seekerEmail: user.email }),
// // // //       });
// // // //       const data = await res.json();
// // // //       if (res.ok) {
// // // //         alert("💾 Job saved!");
// // // //         fetchApplications(); // refresh
// // // //       } else {
// // // //         alert(data.message || "Failed to save job");
// // // //       }
// // // //     } catch (err) {
// // // //       console.error("Error saving job:", err);
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
// // // //       <h2>Seeker Dashboard</h2>
// // // //       <p>Welcome, {user?.email}</p>

// // // //       {/* Tabs */}
// // // //       <div style={{ marginBottom: "20px" }}>
// // // //         <button onClick={() => setActiveTab("jobs")} style={activeTab === "jobs" ? tabActive : tabStyle}>
// // // //           Available Jobs
// // // //         </button>
// // // //         <button onClick={() => setActiveTab("applied")} style={activeTab === "applied" ? tabActive : tabStyle}>
// // // //           Applied Jobs
// // // //         </button>
// // // //         <button onClick={() => setActiveTab("saved")} style={activeTab === "saved" ? tabActive : tabStyle}>
// // // //           Saved Jobs
// // // //         </button>
// // // //       </div>

// // // //       {/* Available Jobs */}
// // // //       {activeTab === "jobs" && (
// // // //         <div style={cardGrid}>
// // // //           {jobs.map((job) => (
// // // //             <div key={job._id} style={cardStyle}>
// // // //               <h3>{job.title}</h3>
// // // //               <p><b>Company:</b> {job.companyName}</p>
// // // //               <p><b>Location:</b> {job.location}</p>
// // // //               <p><b>Salary:</b> {job.salary}</p>
// // // //               <p><b>Type:</b> {job.jobType}</p>
// // // //               <p><b>Description:</b> {job.description}</p>
// // // //               <p><b>Requirements:</b> {Array.isArray(job.requirements) ? job.requirements.join(", ") : job.requirements}</p>
// // // //               <p><b>Deadline:</b> {job.deadline}</p>
// // // //               <p>
// // // //                 <b>Website:</b>{" "}
// // // //                 <a href={job.companyWebsite} target="_blank" rel="noreferrer">
// // // //                   {job.companyWebsite}
// // // //                 </a>
// // // //               </p>
// // // //               <button style={btnApply} onClick={() => applyJob(job._id)}>Apply</button>
// // // //               <button style={btnSave} onClick={() => saveJob(job._id)}>Save</button>
// // // //             </div>
// // // //           ))}
// // // //         </div>
// // // //       )}

// // // //       {/* Applied Jobs */}
// // // //       {activeTab === "applied" && (
// // // //         <div style={cardGrid}>
// // // //           {applications.filter(app => app.status !== "Saved").map(app => (
// // // //             <div key={app._id} style={cardStyle}>
// // // //               <h3>{app.jobId?.title}</h3>
// // // //               <p><b>Company:</b> {app.jobId?.companyName}</p>
// // // //               <p><b>Location:</b> {app.jobId?.location}</p>
// // // //               <p><b>Salary:</b> {app.jobId?.salary}</p>
// // // //               <p><b>Type:</b> {app.jobId?.jobType}</p>
// // // //               <p><b>Description:</b> {app.jobId?.description}</p>
// // // //               <p>
// // // //                 <b>Requirements:</b>{" "}
// // // //                 {Array.isArray(app.jobId?.requirements)
// // // //                   ? app.jobId?.requirements.join(", ")
// // // //                   : app.jobId?.requirements}
// // // //               </p>
// // // //               <p><b>Deadline:</b> {app.jobId?.deadline}</p>
// // // //               <p><b>Status:</b> {app.status}</p>
// // // //               <p>
// // // //                 <b>Website:</b>{" "}
// // // //                 <a href={app.jobId?.companyWebsite} target="_blank" rel="noreferrer">
// // // //                   {app.jobId?.companyWebsite}
// // // //                 </a>
// // // //               </p>
// // // //             </div>
// // // //           ))}
// // // //         </div>
// // // //       )}

// // // //       {/* Saved Jobs */}
// // // //       {activeTab === "saved" && (
// // // //         <div style={cardGrid}>
// // // //           {applications.filter(app => app.status === "Saved").map(app => (
// // // //             <div key={app._id} style={cardStyle}>
// // // //               <h3>{app.jobId?.title}</h3>
// // // //               <p><b>Company:</b> {app.jobId?.companyName}</p>
// // // //               <p><b>Location:</b> {app.jobId?.location}</p>
// // // //               <p><b>Salary:</b> {app.jobId?.salary}</p>
// // // //               <p><b>Type:</b> {app.jobId?.jobType}</p>
// // // //               <p><b>Description:</b> {app.jobId?.description}</p>
// // // //               <p>
// // // //                 <b>Requirements:</b>{" "}
// // // //                 {Array.isArray(app.jobId?.requirements)
// // // //                   ? app.jobId?.requirements.join(", ")
// // // //                   : app.jobId?.requirements}
// // // //               </p>
// // // //               <p><b>Deadline:</b> {app.jobId?.deadline}</p>
// // // //               <p><b>Status:</b> {app.status}</p>
// // // //               <p>
// // // //                 <b>Website:</b>{" "}
// // // //                 <a href={app.jobId?.companyWebsite} target="_blank" rel="noreferrer">
// // // //                   {app.jobId?.companyWebsite}
// // // //                 </a>
// // // //               </p>
// // // //             </div>
// // // //           ))}
// // // //         </div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // }

// // // // // CSS
// // // // const cardGrid = {
// // // //   display: "grid",
// // // //   gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
// // // //   gap: "20px",
// // // // };
// // // // const cardStyle = {
// // // //   border: "1px solid #ddd",
// // // //   padding: "20px",
// // // //   borderRadius: "10px",
// // // //   boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
// // // // };
// // // // const tabStyle = { padding: "10px 20px", cursor: "pointer", marginRight: "5px" };
// // // // const tabActive = { ...tabStyle, background: "#007bff", color: "white", fontWeight: "bold" };
// // // // const btnApply = { background: "green", color: "white", border: "none", padding: "8px 12px", marginRight: "8px", cursor: "pointer" };
// // // // const btnSave = { background: "orange", color: "white", border: "none", padding: "8px 12px", cursor: "pointer" };



// // // import React, { useEffect, useState } from "react";

// // // export default function SeekerDashboard() {
// // //   const user = JSON.parse(localStorage.getItem("user")); // still need email from login response
// // //   const [jobs, setJobs] = useState([]);
// // //   const [applications, setApplications] = useState([]);
// // //   const [activeTab, setActiveTab] = useState("jobs");

// // //   // ✅ Fetch all jobs
// // //   useEffect(() => {
// // //   const fetchJobs = async () => {
// // //     try {
// // //       const res = await fetch("http://localhost:5000/api/jobs");
// // //       const data = await res.json();
// // //       console.log("All jobs for seekers:", data);
// // //       setJobs(data);
// // //     } catch (err) {
// // //       console.error("Error fetching jobs:", err);
// // //     }
// // //   };
// // //   fetchJobs();
// // // }, []);

// // //   // ✅ Fetch seeker applications (applied + saved)
// // //   const fetchApplications = async () => {
// // //     if (!user?.email) return;
// // //     try {
// // //       const res = await fetch(`http://localhost:5000/api/applications/seeker/${user.email}`);
// // //       const data = await res.json();
// // //       setApplications(data);
// // //     } catch (err) {
// // //       console.error("Error fetching applications:", err);
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     fetchApplications();
// // //   }, [user?.email]);

// // //   // ✅ Apply Job (using seekerEmail instead of token)
// // //   const applyJob = async (jobId) => {
// // //     if (!user?.email) return alert("Login required");
// // //     try {
// // //       const res = await fetch("http://localhost:5000/api/applications/apply", {
// // //         method: "POST",
// // //         headers: { "Content-Type": "application/json" },
// // //         body: JSON.stringify({ jobId, seekerEmail: user.email }),
// // //       });
// // //       const data = await res.json();
// // //       if (res.ok) {
// // //         alert("✅ Applied successfully!");
// // //         fetchApplications();
// // //       } else {
// // //         alert(data.message || "Failed to apply");
// // //       }
// // //     } catch (err) {
// // //       console.error("Error applying job:", err);
// // //     }
// // //   };

// // //   // ✅ Save Job (using seekerEmail instead of token)
// // //   const saveJob = async (jobId) => {
// // //     if (!user?.email) return alert("Login required");
// // //     try {
// // //       const res = await fetch("http://localhost:5000/api/applications/save", {
// // //         method: "POST",
// // //         headers: { "Content-Type": "application/json" },
// // //         body: JSON.stringify({ jobId, seekerEmail: user.email }),
// // //       });
// // //       const data = await res.json();
// // //       if (res.ok) {
// // //         alert("💾 Job saved!");
// // //         fetchApplications();
// // //       } else {
// // //         alert(data.message || "Failed to save job");
// // //       }
// // //     } catch (err) {
// // //       console.error("Error saving job:", err);
// // //     }
// // //   };

// // //   return (
// // //     <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
// // //       <h2>Seeker Dashboard</h2>
// // //       <p>Welcome, {user?.email}</p>

// // //       {/* Tabs */}
// // //       <div style={{ marginBottom: "20px" }}>
// // //         <button onClick={() => setActiveTab("jobs")} style={activeTab === "jobs" ? tabActive : tabStyle}>
// // //           Available Jobs
// // //         </button>
// // //         <button onClick={() => setActiveTab("applied")} style={activeTab === "applied" ? tabActive : tabStyle}>
// // //           Applied Jobs
// // //         </button>
// // //         <button onClick={() => setActiveTab("saved")} style={activeTab === "saved" ? tabActive : tabStyle}>
// // //           Saved Jobs
// // //         </button>
// // //       </div>

// // //       {/* Available Jobs */}
// // //       {activeTab === "jobs" && (
// // //         <div style={cardGrid}>
// // //           {jobs.map((job) => (
// // //             <div key={job._id} style={cardStyle}>
// // //               <h3>{job.title}</h3>
// // //               <p><b>Company:</b> {job.companyName}</p>
// // //               <p><b>Location:</b> {job.location}</p>
// // //               <p><b>Salary:</b> {job.salary}</p>
// // //               <p><b>Type:</b> {job.jobType}</p>
// // //               <p><b>Description:</b> {job.description}</p>
// // //               <p><b>Requirements:</b> {Array.isArray(job.requirements) ? job.requirements.join(", ") : job.requirements}</p>
// // //               <p><b>Deadline:</b> {job.deadline}</p>
// // //               <p>
// // //                 <b>Website:</b>{" "}
// // //                 <a href={job.companyWebsite} target="_blank" rel="noreferrer">
// // //                   {job.companyWebsite}
// // //                 </a>
// // //               </p>
// // //               <button style={btnApply} onClick={() => applyJob(job._id)}>Apply</button>
// // //               <button style={btnSave} onClick={() => saveJob(job._id)}>Save</button>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       )}

// // //       {/* Applied Jobs */}
// // //       {activeTab === "applied" && (
// // //         <div style={cardGrid}>
// // //           {applications.filter(app => app.status !== "Saved").map(app => (
// // //             <div key={app._id} style={cardStyle}>
// // //               <h3>{app.jobId?.title}</h3>
// // //               <p><b>Company:</b> {app.jobId?.companyName}</p>
// // //               <p><b>Location:</b> {app.jobId?.location}</p>
// // //               <p><b>Salary:</b> {app.jobId?.salary}</p>
// // //               <p><b>Type:</b> {app.jobId?.jobType}</p>
// // //               <p><b>Description:</b> {app.jobId?.description}</p>
// // //               <p><b>Status:</b> {app.status}</p>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       )}

// // //       {/* Saved Jobs */}
// // //       {activeTab === "saved" && (
// // //         <div style={cardGrid}>
// // //           {applications.filter(app => app.status === "Saved").map(app => (
// // //             <div key={app._id} style={cardStyle}>
// // //               <h3>{app.jobId?.title}</h3>
// // //               <p><b>Company:</b> {app.jobId?.companyName}</p>
// // //               <p><b>Location:</b> {app.jobId?.location}</p>
// // //               <p><b>Salary:</b> {app.jobId?.salary}</p>
// // //               <p><b>Type:</b> {app.jobId?.jobType}</p>
// // //               <p><b>Description:</b> {app.jobId?.description}</p>
// // //               <p><b>Status:</b> {app.status}</p>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // }

// // // // CSS
// // // const cardGrid = { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" };
// // // const cardStyle = { border: "1px solid #ddd", padding: "20px", borderRadius: "10px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" };
// // // const tabStyle = { padding: "10px 20px", cursor: "pointer", marginRight: "5px" };
// // // const tabActive = { ...tabStyle, background: "#007bff", color: "white", fontWeight: "bold" };
// // // const btnApply = { background: "green", color: "white", border: "none", padding: "8px 12px", marginRight: "8px", cursor: "pointer" };
// // // const btnSave = { background: "orange", color: "white", border: "none", padding: "8px 12px", cursor: "pointer" };









// // import React, { useEffect, useState } from "react";

// // export default function SeekerDashboard() {
// //   const user = JSON.parse(localStorage.getItem("user")); 
// //   const [jobs, setJobs] = useState([]);
// //   const [applications, setApplications] = useState([]);
// //   const [activeTab, setActiveTab] = useState("jobs");

// //   // ✅ Fetch all jobs
// //   useEffect(() => {
// //     const fetchJobs = async () => {
// //       try {
// //         const res = await fetch("http://localhost:5000/api/jobs");
// //         const data = await res.json();
// //         console.log("All jobs for seekers:", data);
// //         setJobs(data);
// //       } catch (err) {
// //         console.error("Error fetching jobs:", err);
// //       }
// //     };
// //     fetchJobs();
// //   }, []);

// //   // ✅ Fetch seeker applications (applied + saved)
// //   const fetchApplications = async () => {
// //     if (!user?.email) return;
// //     try {
// //       const res = await fetch(`http://localhost:5000/api/applications/seeker/${user.email}`);
// //       const data = await res.json();
// //       setApplications(data);
// //     } catch (err) {
// //       console.error("Error fetching applications:", err);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchApplications();
// //   }, [user?.email]);

// //   // ✅ Apply Job
// //   const applyJob = async (jobId) => {
// //     if (!user?.email) return alert("Login required");
// //     try {
// //       const res = await fetch("http://localhost:5000/api/applications/apply", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({ jobId, seekerEmail: user.email }),
// //       });
// //       const data = await res.json();
// //       if (res.ok) {
// //         alert("✅ Applied successfully!");
// //         fetchApplications();
// //       } else {
// //         alert(data.message || "Failed to apply");
// //       }
// //     } catch (err) {
// //       console.error("Error applying job:", err);
// //     }
// //   };

// //   // ✅ Save Job
// //   const saveJob = async (jobId) => {
// //     if (!user?.email) return alert("Login required");
// //     try {
// //       const res = await fetch("http://localhost:5000/api/applications/save", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({ jobId, seekerEmail: user.email }),
// //       });
// //       const data = await res.json();
// //       if (res.ok) {
// //         alert("💾 Job saved!");
// //         fetchApplications();
// //       } else {
// //         alert(data.message || "Failed to save job");
// //       }
// //     } catch (err) {
// //       console.error("Error saving job:", err);
// //     }
// //   };

// //   return (
// //     <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
// //       <h2>Seeker Dashboard</h2>
// //       <p>Welcome, {user?.email}</p>

// //       {/* Tabs */}
// //       <div style={{ marginBottom: "20px" }}>
// //         <button onClick={() => setActiveTab("jobs")} style={activeTab === "jobs" ? tabActive : tabStyle}>
// //           Available Jobs
// //         </button>
// //         <button onClick={() => setActiveTab("applied")} style={activeTab === "applied" ? tabActive : tabStyle}>
// //           Applied Jobs
// //         </button>
// //         <button onClick={() => setActiveTab("saved")} style={activeTab === "saved" ? tabActive : tabStyle}>
// //           Saved Jobs
// //         </button>
// //       </div>

// //       {/* Available Jobs */}
// //       {activeTab === "jobs" && (
// //         <div style={cardGrid}>
// //           {jobs.map((job) => (
// //             <div key={job._id} style={cardStyle}>
// //               <h3>{job.title}</h3>
// //               <p><b>Company:</b> {job.companyName}</p>
// //               <p><b>Location:</b> {job.location}</p>
// //               <p><b>Salary:</b> {job.salary}</p>
// //               <p><b>Type:</b> {job.jobType}</p>
// //               <p><b>Description:</b> {job.description}</p>
// //               <p><b>Requirements:</b> {Array.isArray(job.requirements) ? job.requirements.join(", ") : job.requirements}</p>
// //               <p><b>Deadline:</b> {job.deadline}</p>
// //               <p>
// //                 <b>Website:</b>{" "}
// //                 <a href={job.companyWebsite} target="_blank" rel="noreferrer">
// //                   {job.companyWebsite}
// //                 </a>
// //               </p>
// //               <button style={btnApply} onClick={() => applyJob(job._id)}>Apply</button>
// //               <button style={btnSave} onClick={() => saveJob(job._id)}>Save</button>
// //             </div>
// //           ))}
// //         </div>
// //       )}

// //       {/* Applied Jobs */}
// //       {activeTab === "applied" && (
// //         <div style={cardGrid}>
// //           {applications.filter(app => app.status !== "Saved").map(app => (
// //             <div key={app._id} style={cardStyle}>
// //               <h3>{app.jobId?.title}</h3>
// //               <p><b>Company:</b> {app.jobId?.companyName}</p>
// //               <p><b>Location:</b> {app.jobId?.location}</p>
// //               <p><b>Salary:</b> {app.jobId?.salary}</p>
// //               <p><b>Type:</b> {app.jobId?.jobType}</p>
// //               <p><b>Description:</b> {app.jobId?.description}</p>
// //               <p><b>Status:</b> {app.status}</p>
// //             </div>
// //           ))}
// //         </div>
// //       )}

// //       {/* Saved Jobs */}
// //       {activeTab === "saved" && (
// //         <div style={cardGrid}>
// //           {applications.filter(app => app.status === "Saved").map(app => (
// //             <div key={app._id} style={cardStyle}>
// //               <h3>{app.jobId?.title}</h3>
// //               <p><b>Company:</b> {app.jobId?.companyName}</p>
// //               <p><b>Location:</b> {app.jobId?.location}</p>
// //               <p><b>Salary:</b> {app.jobId?.salary}</p>
// //               <p><b>Type:</b> {app.jobId?.jobType}</p>
// //               <p><b>Description:</b> {app.jobId?.description}</p>
// //               <p><b>Status:</b> {app.status}</p>
// //             </div>
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// // // CSS
// // const cardGrid = { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" };
// // const cardStyle = { border: "1px solid #ddd", padding: "20px", borderRadius: "10px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)", position: "relative", zIndex: 1 };
// // const tabStyle = { padding: "10px 20px", cursor: "pointer", marginRight: "5px" };
// // const tabActive = { ...tabStyle, background: "#007bff", color: "white", fontWeight: "bold" };

// // // ✅ Fix buttons so they are always clickable
// // const btnApply = { 
// //   background: "green", 
// //   color: "white", 
// //   border: "none", 
// //   padding: "8px 12px", 
// //   marginRight: "8px", 
// //   cursor: "pointer",
// //   position: "relative",
// //   zIndex: 9999,
// //   pointerEvents: "auto"
// // };
// // const btnSave = { 
// //   background: "orange", 
// //   color: "white", 
// //   border: "none", 
// //   padding: "8px 12px", 
// //   cursor: "pointer",
// //   position: "relative",
// //   zIndex: 9999,
// //   pointerEvents: "auto"
// // };



// import React, { useEffect, useState } from "react";

// export default function SeekerDashboard() {
//   const user = JSON.parse(localStorage.getItem("user"));
//   const [jobs, setJobs] = useState([]);
//   const [applications, setApplications] = useState([]);
//   const [activeTab, setActiveTab] = useState("jobs");

//   // ✅ Fetch all jobs
//   useEffect(() => {
//     const fetchJobs = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/api/jobs");
//         const data = await res.json();
//         console.log("All jobs for seekers:", data);
//         setJobs(data);
//       } catch (err) {
//         console.error("Error fetching jobs:", err);
//       }
//     };
//     fetchJobs();
//   }, []);

//   // ✅ Fetch seeker applications (applied + saved)
//   const fetchApplications = async () => {
//     if (!user?.email) return;
//     try {
//       const res = await fetch(`http://localhost:5000/api/applications/seeker/${encodeURIComponent(user.email)}`);
//       const data = await res.json();
//       setApplications(data);
//     } catch (err) {
//       console.error("Error fetching applications:", err);
//     }
//   };

//   useEffect(() => {
//     fetchApplications();
//   }, [user?.email]);

//   // ✅ Unified creator for Apply/Save
//   const createApplication = async ({ jobId, employerEmail, status }) => {
//     if (!user?.email) return alert("Login required");
//     if (!employerEmail) {
//       alert("This job is missing employer email (postedBy).");
//       return;
//     }
//     try {
//       const res = await fetch("http://localhost:5000/api/applications", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           jobId,
//           seekerEmail: user.email,
//           employerEmail,
//           status, // "Applied" or "Saved"
//         }),
//       });

//       let data;
//       try { data = await res.json(); } catch { data = {}; }

//       if (!res.ok) {
//         console.error("Apply/Save failed:", data || (await res.text()));
//         return alert(data?.message || "Request failed");
//       }

//       alert(status === "Applied" ? "✅ Applied successfully!" : "💾 Job saved!");
//       fetchApplications();
//     } catch (err) {
//       console.error("Error creating application:", err);
//       alert("Network error. Check console for details.");
//     }
//   };

//   // ✅ Apply/Save wrappers used by buttons
//   const applyJob = (jobId, employerEmail) =>
//     createApplication({ jobId, employerEmail, status: "Applied" });

//   const saveJob = (jobId, employerEmail) =>
//     createApplication({ jobId, employerEmail, status: "Saved" });

//   return (
//     <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
//       <h2>Seeker Dashboard</h2>
//       <p>Welcome, {user?.email}</p>

//       {/* Tabs */}
//       <div style={{ marginBottom: "20px" }}>
//         <button onClick={() => setActiveTab("jobs")} style={activeTab === "jobs" ? tabActive : tabStyle}>
//           Available Jobs
//         </button>
//         <button onClick={() => setActiveTab("applied")} style={activeTab === "applied" ? tabActive : tabStyle}>
//           Applied Jobs
//         </button>
//         <button onClick={() => setActiveTab("saved")} style={activeTab === "saved" ? tabActive : tabStyle}>
//           Saved Jobs
//         </button>
//       </div>

//       {/* Available Jobs */}
//       {activeTab === "jobs" && (
//         <div style={cardGrid}>
//           {jobs.map((job) => (
//             <div key={job._id} style={cardStyle}>
//               <h3>{job.title}</h3>
//               <p><b>Company:</b> {job.companyName}</p>
//               <p><b>Location:</b> {job.location}</p>
//               <p><b>Salary:</b> {job.salary}</p>
//               <p><b>Type:</b> {job.jobType}</p>
//               <p><b>Description:</b> {job.description}</p>
//               <p><b>Requirements:</b> {Array.isArray(job.requirements) ? job.requirements.join(", ") : job.requirements}</p>
//               <p><b>Deadline:</b> {job.deadline}</p>
//               <p>
//                 <b>Website:</b>{" "}
//                 <a href={job.companyWebsite} target="_blank" rel="noreferrer">
//                   {job.companyWebsite}
//                 </a>
//               </p>
//               {/* 👇 pass employerEmail = job.postedBy */}
//               <button style={btnApply} onClick={() => applyJob(job._id, job.postedBy)}>Apply</button>
//               <button style={btnSave} onClick={() => saveJob(job._id, job.postedBy)}>Save</button>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Applied Jobs */}
//       {activeTab === "applied" && (
//         <div style={cardGrid}>
//           {applications.filter(app => app.status !== "Saved").map(app => (
//             <div key={app._id} style={cardStyle}>
//               <h3>{app.jobId?.title}</h3>
//               <p><b>Company:</b> {app.jobId?.companyName}</p>
//               <p><b>Location:</b> {app.jobId?.location}</p>
//               <p><b>Salary:</b> {app.jobId?.salary}</p>
//               <p><b>Type:</b> {app.jobId?.jobType}</p>
//               <p><b>Description:</b> {app.jobId?.description}</p>
//               <p><b>Status:</b> {app.status}</p>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Saved Jobs */}
//       {activeTab === "saved" && (
//         <div style={cardGrid}>
//           {applications.filter(app => app.status === "Saved").map(app => (
//             <div key={app._id} style={cardStyle}>
//               <h3>{app.jobId?.title}</h3>
//               <p><b>Company:</b> {app.jobId?.companyName}</p>
//               <p><b>Location:</b> {app.jobId?.location}</p>
//               <p><b>Salary:</b> {app.jobId?.salary}</p>
//               <p><b>Type:</b> {app.jobId?.jobType}</p>
//               <p><b>Description:</b> {app.jobId?.description}</p>
//               <p><b>Status:</b> {app.status}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// // CSS
// const cardGrid = { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" };
// const cardStyle = { border: "1px solid #ddd", padding: "20px", borderRadius: "10px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)", position: "relative", zIndex: 1 };
// const tabStyle = { padding: "10px 20px", cursor: "pointer", marginRight: "5px" };
// const tabActive = { ...tabStyle, background: "#007bff", color: "white", fontWeight: "bold" };

// // Keep buttons clickable
// const btnApply = {
//   background: "green",
//   color: "white",
//   border: "none",
//   padding: "8px 12px",
//   marginRight: "8px",
//   cursor: "pointer",
//   position: "relative",
//   zIndex: 9999,
//   pointerEvents: "auto",
// };
// const btnSave = {
//   background: "orange",
//   color: "white",
//   border: "none",
//   padding: "8px 12px",
//   cursor: "pointer",
//   position: "relative",
//   zIndex: 9999,
//   pointerEvents: "auto",
// };




import React, { useEffect, useState } from "react";

export default function SeekerDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [activeTab, setActiveTab] = useState("jobs");

  // ✅ Fetch all jobs
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/jobs");
        const data = await res.json();
        console.log("All jobs for seekers:", data);
        setJobs(data);
      } catch (err) {
        console.error("Error fetching jobs:", err);
      }
    };
    fetchJobs();
  }, []);

  // ✅ Fetch seeker applications (applied + saved)
  const fetchApplications = async () => {
    if (!user?.email) return;
    try {
      const res = await fetch(
        `http://localhost:5000/api/applications/seeker/${encodeURIComponent(
          user.email
        )}`
      );
      const data = await res.json();
      setApplications(data);
    } catch (err) {
      console.error("Error fetching applications:", err);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [user?.email]);

  // ✅ Corrected Apply/Save
  const createApplication = async ({ jobId, employerEmail, status }) => {
    if (!user?.email) return alert("Login required");
    if (!employerEmail) {
      alert("This job is missing employer email (postedBy).");
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/api/applications/seeker", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId,
          seekerEmail: user.email,
          employerEmail,
          status, // "Applied" or "Saved"
        }),
      });

      let data;
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      if (!res.ok) {
        console.error("Apply/Save failed:", data || (await res.text()));
        return alert(data?.message || "Request failed");
      }

      alert(status === "Applied" ? "✅ Applied successfully!" : "💾 Job saved!");
      fetchApplications();
    } catch (err) {
      console.error("Error creating application:", err);
      alert("Network error. Check console for details.");
    }
  };

  // ✅ Apply/Save wrappers
  const applyJob = (jobId, employerEmail) =>
    createApplication({ jobId, employerEmail, status: "Applied" });

  const saveJob = (jobId, employerEmail) =>
    createApplication({ jobId, employerEmail, status: "Saved" });

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
      <h2>Seeker Dashboard</h2>
      <p>Welcome, {user?.email}</p>

      {/* Tabs */}
      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={() => setActiveTab("jobs")}
          style={activeTab === "jobs" ? tabActive : tabStyle}
        >
          Available Jobs
        </button>
        <button
          onClick={() => setActiveTab("applied")}
          style={activeTab === "applied" ? tabActive : tabStyle}
        >
          Applied Jobs
        </button>
        <button
          onClick={() => setActiveTab("saved")}
          style={activeTab === "saved" ? tabActive : tabStyle}
        >
          Saved Jobs
        </button>
      </div>

      {/* Available Jobs */}
      {activeTab === "jobs" && (
        <div style={cardGrid}>
          {jobs.map((job) => (
            <div key={job._id} style={cardStyle}>
              <h3>{job.title}</h3>
              <p>
                <b>Company:</b> {job.companyName}
              </p>
              <p>
                <b>Location:</b> {job.location}
              </p>
              <p>
                <b>Salary:</b> {job.salary}
              </p>
              <p>
                <b>Type:</b> {job.jobType}
              </p>
              <p>
                <b>Description:</b> {job.description}
              </p>
              <p>
                <b>Requirements:</b>{" "}
                {Array.isArray(job.requirements)
                  ? job.requirements.join(", ")
                  : job.requirements}
              </p>
              <p>
                <b>Deadline:</b> {job.deadline}
              </p>
              <p>
                <b>Website:</b>{" "}
                <a href={job.companyWebsite} target="_blank" rel="noreferrer">
                  {job.companyWebsite}
                </a>
              </p>
              {/* 👇 pass employerEmail = job.postedBy */}
              <button
                style={btnApply}
                onClick={() => applyJob(job._id, job.postedBy)}
              >
                Apply
              </button>
              <button
                style={btnSave}
                onClick={() => saveJob(job._id, job.postedBy)}
              >
                Save
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Applied Jobs */}
      {activeTab === "applied" && (
        <div style={cardGrid}>
          {applications
            .filter((app) => app.status !== "Saved")
            .map((app) => (
              <div key={app._id} style={cardStyle}>
                <h3>{app.jobId?.title}</h3>
                <p>
                  <b>Company:</b> {app.jobId?.companyName}
                </p>
                <p>
                  <b>Location:</b> {app.jobId?.location}
                </p>
                <p>
                  <b>Salary:</b> {app.jobId?.salary}
                </p>
                <p>
                  <b>Type:</b> {app.jobId?.jobType}
                </p>
                <p>
                  <b>Description:</b> {app.jobId?.description}
                </p>
                <p>
                  <b>Status:</b> {app.status}
                </p>
              </div>
            ))}
        </div>
      )}

      {/* Saved Jobs */}
      {activeTab === "saved" && (
        <div style={cardGrid}>
          {applications
            .filter((app) => app.status === "Saved")
            .map((app) => (
              <div key={app._id} style={cardStyle}>
                <h3>{app.jobId?.title}</h3>
                <p>
                  <b>Company:</b> {app.jobId?.companyName}
                </p>
                <p>
                  <b>Location:</b> {app.jobId?.location}
                </p>
                <p>
                  <b>Salary:</b> {app.jobId?.salary}
                </p>
                <p>
                  <b>Type:</b> {app.jobId?.jobType}
                </p>
                <p>
                  <b>Description:</b> {app.jobId?.description}
                </p>
                <p>
                  <b>Status:</b> {app.status}
                </p>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

// CSS
const cardGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
  gap: "20px",
};
const cardStyle = {
  border: "1px solid #ddd",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  position: "relative",
  zIndex: 1,
};
const tabStyle = {
  padding: "10px 20px",
  cursor: "pointer",
  marginRight: "5px",
};
const tabActive = {
  ...tabStyle,
  background: "#007bff",
  color: "white",
  fontWeight: "bold",
};

// Keep buttons clickable
const btnApply = {
  background: "green",
  color: "white",
  border: "none",
  padding: "8px 12px",
  marginRight: "8px",
  cursor: "pointer",
  position: "relative",
  zIndex: 9999,
  pointerEvents: "auto",
};
const btnSave = {
  background: "orange",
  color: "white",
  border: "none",
  padding: "8px 12px",
  cursor: "pointer",
  position: "relative",
  zIndex: 9999,
  pointerEvents: "auto",
};
