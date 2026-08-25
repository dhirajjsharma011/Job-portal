import React, { useState, useEffect } from "react";
import Nav from "./Nav";
import axios from "axios";
import "../styling/contact.css";

const ContactUs = () => {
  const [contactData, setContactData] = useState({
    email: "support@jobportal.com",
    phone: "+1 (800) 123-4567",
    address: "102, Tech Park, Phase-2, Sector 62, Noida, India"
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const fetchContactData = async () => {
    try {
      const response = await axios.get(
        "https://job-service-f590.onrender.com/api/site-content/contact"
      );

      if (response.data.success) {
        const content = response.data.content;

        setContactData({
          email: content.email || "support@jobportal.com",
          phone: content.phone || "+1 (800) 123-4567",
          address:
            content.address ||
            "102, Tech Park, Phase-2, Sector 62, Noida, India",
        });
      }
    } catch (error) {
      console.error("Error fetching contact data:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchContactData();
}, []);

  if (loading) {
    return <div className="loading-spinner">Loading Contact Details...</div>;
  }

  return (
    <div>
      <Nav/>  
    <div className="contact-container">
      {/* Header Section */}
      <div className="contact-header">
        <h1 className="contact-title">Contact Us</h1>
        <p className="contact-subtitle">
          Have questions about job postings, account setup, or corporate partnerships? 
          Our support team is here to help you 24/7.
        </p>
      </div>

      <hr className="contact-divider" />

      {/* Details Grid */}
      <div className="contact-grid">
        
        {/* Card 1: Job Seekers Support - DYNAMIC EMAIL & PHONE */}
        <div className="contact-card">
          <div className="contact-icon">👤</div>
          <h3>Job Seeker Support</h3>
          <p className="contact-text">
            If you are facing issues with your resume upload, job applications, or account settings, reach out to our candidate helpdesk.
          </p>
          <div className="contact-info-meta">
            <p><strong>Email:</strong> {contactData.email}</p>
            <p><strong>Helpline:</strong> {contactData.phone}</p>
          </div>
        </div>

        {/* Card 2: Employer & Recruiter Queries - (Aap chahein toh iske liye backend schema mein alag fields bhi rakh sakte hain, abhi ke liye default email use ho rha hai) */}
        <div className="contact-card">
          <div className="contact-icon">💼</div>
          <h3>Employer & Recruiter Queries</h3>
          <p className="contact-text">
            For premium job posting plans, enterprise hiring solutions, or advertisement queries on our portal, contact our sales team.
          </p>
          <div className="contact-info-meta">
            <p><strong>Email:</strong> corporate@jobportal.com</p>
            <p><strong>Helpline:</strong> {contactData.phone}</p>
          </div>
        </div>

        {/* Card 3: Corporate Office Address - DYNAMIC ADDRESS */}
        <div className="contact-card">
          <div className="contact-icon">📍</div>
          <h3>Corporate Headquarters</h3>
          <p className="contact-text">
            Our main office is located in the tech hub. Feel free to reach out to us via mail for legal or official corporate communications.
          </p>
          <div className="contact-info-meta">
            <p><strong>Address:</strong> {contactData.address}</p>
          </div>
        </div>

        {/* Card 4: Operating Hours */}
        <div className="contact-card">
          <div className="contact-icon">🕒</div>
          <h3>Support Timings</h3>
          <p className="contact-text">
            While our portal is active 24/7, our human support executives and relationship managers are available during official working hours.
          </p>
          <div className="contact-info-meta">
            <p><strong>Monday - Friday:</strong> 9:00 AM to 6:00 PM</p>
            <p><strong>Saturday:</strong> 10:00 AM to 2:00 PM (Sunday Closed)</p>
          </div>
        </div>

      </div>

      {/* Footer Note */}
      <div className="contact-footer-note">
        <p> <strong>Quick Tip:</strong> Before reaching out, you can also check our <strong>FAQs</strong> page for instant answers to common questions regarding password resets and job alerts.</p>
      </div>
      </div>
    </div>
  );
};

export default ContactUs;
