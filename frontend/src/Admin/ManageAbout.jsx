import React, { useState, useEffect } from "react";
import axios from "axios";
import "../admincss/manageabout.css"

const ManageAbout= () => {
  const [about, setAbout] = useState({ title: "", description: "" });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ text: "", type: "" });

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        const res = await axios.get("https://job-service-f590.onrender.com/api/aboutus");
        if (res.data) {
          setAbout({
            title: res.data.title || "",
            description: res.data.description || "",
          });
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching About Us:", error);
        showAlert("Failed to load About Us content.", "error");
        setLoading(false);
      }
    };
    fetchAboutData();
  }, []);

  const showAlert = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put("https://job-service-f590.onrender.com/api/aboutus/update", about);
      if (response.status === 200) {
        showAlert("About Us section updated successfully! ", "success");
      }
    } catch (error) {
      showAlert("Failed to update About Us section.", "error");
    }
  };

  if (loading) return <div className="admin-loading">Loading About Form...</div>;

  return (
    <div className="admin-cms-container single-form-layout">
      <h1 className="admin-cms-title"> Manage About Us Content</h1>
      <p className="admin-cms-subtitle">Modify the main introduction text of your Job Portal.</p>

      {message.text && <div className={`cms-alert alert-${message.type}`}>{message.text}</div>}

      <div className="cms-card">
        <h2>About Us Details</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Hero Title</label>
            <input
              type="text"
              value={about.title}
              onChange={(e) => setAbout({ ...about, title: e.target.value })}
              placeholder="e.g., About Our Job Portal"
              required
            />
          </div>

          <div className="form-group">
            <label>Hero Subtitle / Main Description</label>
            <textarea
              rows="8"
              value={about.description}
              onChange={(e) => setAbout({ ...about, description: e.target.value })}
              placeholder="Write the content that users see when they visit About Us..."
              required
            ></textarea>
          </div>

          <button type="submit" className="cms-btn btn-about">Update About Us</button>
        </form>
      </div>
    </div>
  );
};

export default ManageAbout;
