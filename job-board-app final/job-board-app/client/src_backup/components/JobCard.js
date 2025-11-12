import React from "react";

function JobCard({ job, onApply }) {
  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p className="company">{job.company}</p>
      <p>{job.description}</p>
      <button onClick={() => onApply(job._id)}>Apply</button>
    </div>
  );
}

export default JobCard;
