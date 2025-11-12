import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container my-5">
      <div className="text-center">
        <h1 className="fw-bold">Welcome to the Job Board</h1>
        <p className="text-muted">
          Find your dream job or post new opportunities!
        </p>
        <div className="mt-4">
          <Link to="/jobs" className="btn btn-primary btn-lg me-3">
            Browse Jobs
          </Link>
          <Link to="/post-job" className="btn btn-outline-primary btn-lg">
            Post a Job
          </Link>
        </div>
      </div>
    </div>
  );
}
