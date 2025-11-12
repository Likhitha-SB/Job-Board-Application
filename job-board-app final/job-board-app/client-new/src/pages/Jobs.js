// src/pages/Jobs.js
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get("http://localhost:5000/api/jobs")
      .then(res => setJobs(res.data))
      .catch(err => console.error(err));
  }, []);

  const applyJob = async (id) => {
    if (!token) return alert("Please login to apply");
    await axios.post(`http://localhost:5000/api/jobs/apply/${id}`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert("Applied successfully");
  };

  return (
    <div>
      <h2>Available Jobs</h2>
      {jobs.map(job => (
        <div key={job._id} className="job-card">
          <h3>{job.title}</h3>
          <p>{job.company}</p>
          <p>Posted by: {job.postedBy?.name}</p>
          <button onClick={() => applyJob(job._id)}>Apply</button>
        </div>
      ))}
    </div>
  );
}
