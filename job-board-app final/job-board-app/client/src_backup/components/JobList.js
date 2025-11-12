import React from "react";
import JobCard from "./JobCard";

function JobList({ jobs, onApply }) {
  return (
    <div>
      {jobs.length === 0 ? (
        <p>No jobs available</p>
      ) : (
        jobs.map((job) => <JobCard key={job._id} job={job} onApply={onApply} />)
      )}
    </div>
  );
}

export default JobList;
