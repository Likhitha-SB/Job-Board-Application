import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

export default function JobDetail() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/jobs/${id}`);
        setJob(res.data);
      } catch (err) {
        console.error("Error fetching job:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  if (loading) return <p className="text-center mt-4">Loading job details...</p>;
  if (!job) return <p className="text-center text-danger mt-4">Job not found</p>;

  return (
    <div className="container mt-4" style={{ maxWidth: "700px" }}>
      <div className="card shadow-sm">
        <div className="card-body">
          <h2 className="card-title">{job.title}</h2>
          <p className="card-text"><strong>Company:</strong> {job.company}</p>
          <p className="card-text">{job.description}</p>
          <Link to="/jobs" className="btn btn-secondary mt-3">⬅ Back to Jobs</Link>
        </div>
      </div>
    </div>
  );
}
