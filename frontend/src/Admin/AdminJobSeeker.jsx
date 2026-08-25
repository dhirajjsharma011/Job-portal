import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../admincss/AdminJobSeekers.css";

const AdminJobSeekers = () => {
  const [jobseekers, setJobseekers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJobSeekers = async () => {
      try {
        const res = await axios.get("https://job-service-f590.onrender.com/api/get-jobseekers");
        // Tumhare backend format { success: true, jobseekers: [...] } ke mutabik res.data.jobseekers liya hai
        setJobseekers(res.data.jobseekers || []); 
      } catch (err) {
        console.error("Data fetch karne me dikkat aayi:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobSeekers();
  }, []);

  return (
    <div className="admin-table-container">
      <h2>Registered Job Seekers ({jobseekers.length})</h2>
      {loading ? (
        <p>Loading Job Seekers...</p>
      ) : jobseekers.length === 0 ? (
        <p>Koi Job Seeker registered nahi hai abhi.</p>
      ) : (
        <table className="admin-data-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Skills</th>
              <th>Experience</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobseekers.map((seeker, index) => (
              <tr key={seeker._id || index}>
                <td>{index + 1}</td>
                <td>{seeker.name}</td>
                <td>{seeker.email}</td>
                <td>{seeker.phone || "N/A"}</td>
                <td>{seeker.skills || seeker.skill || "N/A"}</td>
                <td>{seeker.experience || "Fresher"}</td>
                <td>
                  <button
                    className="btn-view"
                    onClick={() => navigate(`/jobseeker/${seeker._id}`)}
                  >
                    View Profile
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminJobSeekers;
