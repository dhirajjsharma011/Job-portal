import React, { useState, useEffect } from "react";
import axios from "axios";

const ManageContact = () => {
  const [contact, setContact] = useState({ email: "", phone: "", address: "" });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ text: "", type: "" });

  useEffect(() => {
    const fetchContactData = async () => {
      try {
        const res = await axios.get("https://job-service-f590.onrender.com/api/contactus");
        if (res.data) {
          setContact({
            email: res.data.email || "",
            phone: res.data.phone || "",
            address: res.data.address || "",
          });
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching Contact Us:", error);
        showAlert("Failed to load Contact details.", "error");
        setLoading(false);
      }
    };
    fetchContactData();
  }, []);

  const showAlert = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put("https://job-service-f590.onrender.com/api/contactus/update", contact);
      if (response.status === 200) {
        showAlert("Contact details updated successfully!", "success");
      }
    } catch (error) {
      showAlert("Failed to update Contact details.", "error");
    }
  };

  if (loading) return <div className="admin-loading">Loading Contact Form...</div>;

  return (
    <div className="admin-cms-container single-form-layout">
      <h1 className="admin-cms-title"> Manage Contact Us Content</h1>
      <p className="admin-cms-subtitle">Update support emails, helpline numbers, and office addresses.</p>

      {message.text && <div className={`cms-alert alert-${message.type}`}>{message.text}</div>}

      <div className="cms-card">
        <h2>Contact Details</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Support Email</label>
            <input
              type="email"
              value={contact.email}
              onChange={(e) => setContact({ ...contact, email: e.target.value })}
              placeholder="e.g., support@jobportal.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Helpline / Phone Number</label>
            <input
              type="text"
              value={contact.phone}
              onChange={(e) => setContact({ ...contact, phone: e.target.value })}
              placeholder="e.g., +1 (800) 123-4567"
              required
            />
          </div>

          <div className="form-group">
            <label>Office Address</label>
            <textarea
              rows="4"
              value={contact.address}
              onChange={(e) => setContact({ ...contact, address: e.target.value })}
              placeholder="Enter official headquarters location..."
              required
            ></textarea>
          </div>

          <button type="submit" className="cms-btn btn-contact">Update Contact Details</button>
        </form>
      </div>
    </div>
  );
};

export default ManageContact;
