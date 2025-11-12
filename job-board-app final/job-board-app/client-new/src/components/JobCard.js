import React from "react";
import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p><strong>Company:</strong> {job.company}</p>
      <p>{job.description.substring(0, 100)}...</p>
      <Link to={`/jobs/${job._id}`}>View Details</Link>
    </div>
  );
}
