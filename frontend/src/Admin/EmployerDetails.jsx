import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../admincss/employerdetails.css"; 

const EmployerDetails = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
  
  const [employer, setEmployer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    companyName: "",
    email: "",
    phone: "",
    location: ""
  });

  const API_URL = "https://job-service-f590.onrender.com/api";

  const fetchEmployerDetails = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/get-employer/${id}`); 
      const empData = res.data.employer;
      setEmployer(empData);
      setFormData({
        companyName: empData.companyName || empData.name || "",
        email: empData.email || "",
        phone: empData.phone || "",
        location: empData.location || ""
      });
    } catch (err) {
      console.error("Details fetch karne me error:", err);
      alert("Employer details nahi mil payi.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchEmployerDetails();
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API_URL}/update-employer/${id}`, formData);
      alert("Employer data successfully update ho gaya!");
      setIsEditing(false);
      fetchEmployerDetails(); 
    } catch (err) {
      console.error("Update error:", err);
      alert("Update nahi ho paya.");
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Kya aap sach me is employer ko delete karna chahte hain?")) {
      try {
        await axios.delete(`${API_URL}/delete-employer/${id}`);
        alert("Employer successfully delete ho gaya!");
        navigate("/employers"); 
      } catch (err) {
        console.error("Delete error:", err);
        alert("Delete nahi ho paya.");
      }
    }
  };

  if (loading) return <div className="loading-box">Loading Details...</div>;
  if (!employer) return <div className="no-data">Employer nahi mila!</div>;

  return (
    <div className="employer-details-container">
      <button className="btn-back" onClick={() => navigate(-1)}>← Back to List</button>
      
      <div className="details-card">
        <h2>Employer Profile</h2>
        <hr />

        {!isEditing ? (
          // --- VIEW MODE ---
          <div className="view-profile">
            <p><strong>Company Name:</strong> {employer.companyName || employer.name}</p>
            <p><strong>Email:</strong> {employer.email}</p>
            <p><strong>Phone:</strong> {employer.phone || "N/A"}</p>
            <p><strong>Location:</strong> {employer.location || "N/A"}</p>
            
            {/* CSS styles handle actions classes seamlessly now */}
            <div className="profile-actions">
              <button className="btn-edit" onClick={() => setIsEditing(true)}>Edit Details</button>
              <button className="btn-delete" onClick={handleDelete}>Delete Employer</button>
            </div>
          </div>
        ) : (
          // --- EDIT MODE (FORM) ---
          <form onSubmit={handleUpdate} className="edit-profile-form">
            <div className="form-group">
              <label>Company Name</label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
              />
            </div>
            <div className="modal-actions">
              <button type="submit" className="btn-save">Save Changes</button>
              <button type="button" className="btn-cancel" onClick={() => setIsEditing(false)}>
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default EmployerDetails;
