import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // Navigation ke liye import kiya
import axios from "axios";
import "../admincss/AdminEmployers.css";

const AdminEmployers = () => {
  const [employers, setEmployers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();


  const API_URL = "https://job-service-f590.onrender.com/api";


  const fetchEmployers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/get-employers`);
      setEmployers(res.data.employers || []);
    } catch (err) {
      console.error("Data fetch karne me dikkat aayi:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployers();
  }, []);

  return (
    <div className="admin-table-container">
      <div className="admin-header">
        <h2>Registered Employers ({employers.length})</h2>
      </div>

      {loading ? (
        <div className="loading-box">Loading Employers...</div>
      ) : employers.length === 0 ? (
        <p className="no-data">No Employers Regisstered Yet.</p>
      ) : (
        <div className="table-wrapper">
          <table className="admin-data-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Company Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Location</th>
                <th>Actions</th> {/* Ab yahan sirf View dikhega */}
              </tr>
            </thead>
            <tbody>
              {employers.map((emp, index) => (
                <tr key={emp._id || index}>
                  <td>{index + 1}</td>
                  <td className="fw-semibold">{emp.companyName || emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.phone || "N/A"}</td>
                  <td>{emp.location || "N/A"}</td>
                  <td>
                    <button 
                      className="btn-view" 
                      onClick={() => navigate(`/employer/${emp._id}`)}
                    >
                      View Profile
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminEmployers;