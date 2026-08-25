import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "../admincss/jobseekerdetails.css";

const JobSeekerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [jobseeker, setJobseeker] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    skills: "",
    experience: "",
    resume: ""
  });

  const API_URL = "https://job-service-f590.onrender.com/api";

  const fetchJobSeekerDetails = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/get-jobseeker/${id}`);
      const seekerData = res.data.jobseeker;
      setJobseeker(seekerData);
      setFormData({
        name: seekerData.name || "",
        email: seekerData.email || "",
        phone: seekerData.phone || "",
        skills: seekerData.skills || seekerData.skill || "",
        experience: seekerData.experience || "",
        resume: seekerData.resume || ""
      });
    } catch (err) {
      console.error("Details fetch karne me error:", err);
      alert("JobSeeker details nahi mil payi.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchJobSeekerDetails();
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API_URL}/update-jobseeker/${id}`, formData);
      alert("JobSeeker data successfully update ho gaya!");
      setIsEditing(false);
      fetchJobSeekerDetails();
    } catch (err) {
      console.error("Update error:", err);
      alert("Update nahi ho paya.");
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Kya aap sach me is jobseeker ko delete karna chahte hain?")) {
      try {
        await axios.delete(`${API_URL}/delete-jobseeker/${id}`);
        alert("JobSeeker successfully delete ho gaya!");
        navigate("/job-seekers");
      } catch (err) {
        console.error("Delete error:", err);
        alert("Delete nahi ho paya.");
      }
    }
  };

  if (loading) return <div className="loading-box">Loading Details...</div>;
  if (!jobseeker) return <div className="no-data">JobSeeker nahi mila!</div>;

  return (
    <div className="jobseeker-details-container">
      <button className="btn-back" onClick={() => navigate(-1)}>Back to List</button>

      <div className="details-card">
        <h2>JobSeeker Profile</h2>
        <hr />

        {!isEditing ? (
          <div className="view-profile">
            <p><strong>Full Name:</strong> {jobseeker.name}</p>
            <p><strong>Email:</strong> {jobseeker.email}</p>
            <p><strong>Phone:</strong> {jobseeker.phone || "N/A"}</p>
            <p><strong>Skills:</strong> {jobseeker.skills || jobseeker.skill || "N/A"}</p>
            <p><strong>Experience:</strong> {jobseeker.experience || "Fresher"}</p>
            <p><strong>Resume:</strong> {jobseeker.resume || "N/A"}</p>

            <div className="profile-actions">
              <button className="btn-edit" onClick={() => setIsEditing(true)}>Edit Details</button>
              <button className="btn-delete" onClick={handleDelete}>Delete JobSeeker</button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleUpdate} className="edit-profile-form">
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleInputChange} required />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input type="text" name="phone" value={formData.phone} onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label>Skills</label>
              <input type="text" name="skills" value={formData.skills} onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label>Experience</label>
              <input type="text" name="experience" value={formData.experience} onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label>Resume</label>
              <input type="text" name="resume" value={formData.resume} onChange={handleInputChange} />
            </div>
            <div className="modal-actions">
              <button type="submit" className="btn-save">Save Changes</button>
              <button type="button" className="btn-cancel" onClick={() => setIsEditing(false)}>Cancel</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default JobSeekerDetails;
