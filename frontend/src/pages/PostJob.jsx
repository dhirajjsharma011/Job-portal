import React, { useState } from "react";
import axios from "axios"; 
import "../styling/postjob.css";
import JobNav from "../components/JobNav";

const PostJob = () => {
  const [formData, setFormData] = useState({
    category: "Development - IT",
    jobTitle: "",
    jobType: "Full Time", 
    salary: "",
    skill: "",
    expirence: "",
    location: "",
    date: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.jobTitle) {
      setMessage({ type: "error", text: "Job Title is required!" });
      return;
    }

    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      // ✅ /postjob endpoint use kar rahe hain
      const response = await axios.post("https://job-service-f590.onrender.com/api/postjob", formData);
      
      if (response.status === 201 || response.status === 200) {
        setMessage({ type: "success", text: "Job Posted Successfully!" });
       
        setFormData({
          category: "Development - IT",
          jobTitle: "",
          jobType: "Full Time",
          salary: "",
          skill: "",
          expirence: "",
          location: "",
          date: "",
          description: "",
        });
      }
    } catch (error) {
      setMessage({ 
        type: "error", 
        text: error.response?.data?.message || "Server error! Job post nahi ho payi." 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="postjob-wrapper">
      <JobNav />
      
      <div className="postjob-header">
        <h1>Employers | Post a Job</h1>
      </div>

      <div className="postjob-container">
        {message.text && (
          <div className={`form-alert ${message.type === "success" ? "alert-success" : "alert-error"}`}>
            {message.text}
          </div>
        )}

        <form className="postjob-form" onSubmit={handleSubmit}>
          {/* Row 1 */}
          <div className="form-row">
            <div className="form-group">
              <label>Category*</label>
              <select name="category" value={formData.category} onChange={handleChange}>
                <option value="Development - IT">Development - IT</option>
                <option value="Marketing">Marketing</option>
                <option value="Finance">Finance</option>
                <option value="Human Resources">Human Resources</option>
                <option value="Operations">Operations</option>
              </select>
            </div>

            <div className="form-group">
              <label>Job Title*</label>
              <input
                type="text"
                placeholder="Software Application Developer"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="form-row">
            <div className="form-group">
              <label>Job Type</label>
              <select name="jobType" value={formData.jobType} onChange={handleChange}>
                <option value="Full Time">Full Time</option>
                <option value="Part Time">Part Time</option>
                <option value="Remote">Remote</option>
                <option value="Contract">Contract</option>
              </select>
            </div>

            <div className="form-group">
              <label>Salary Package</label>
              <input
                type="text"
                placeholder="80000-100000"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Row 3 */}
          <div className="form-row">
            <div className="form-group">
              <label>Skill Required</label>
              <input
                type="text"
                placeholder="PHP, MySQL, HTML, Bootstrap"
                name="skill"
                value={formData.skill}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Experience (Years)</label>
              <input
                type="text"
                placeholder="2-5"
                name="expirence"
                value={formData.expirence}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Row 4 */}
          <div className="form-row">
            <div className="form-group">
              <label>Job Location</label>
              <input
                type="text"
                placeholder="Noida"
                name="location"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Job Expiration Date</label>
              <input 
                type="date" 
                name="date" 
                value={formData.date}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Description */}
          <div className="form-group full-width">
            <label>Job Description</label>
            <textarea
              rows="6"
              name="description"
              placeholder="Write detailed job description here..."
              value={formData.description}
              onChange={handleChange}
            ></textarea>
          </div>

          {/* Submit Button */}
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Posting..." : "Post Job"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostJob;