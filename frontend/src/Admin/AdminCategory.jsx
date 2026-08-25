import React, { useState, useEffect } from "react";
import axios from "axios";
import { Plus, Loader2, RefreshCw, Layers, CheckCircle } from "lucide-react";
import "../admincss/admincategory.css";

const AdminCategory = () => {
  const [categories, setCategories] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(true);
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await axios.get("https://job-service-f590.onrender.com/api/all-categories");
      if (res.data.success) {
        setCategories(res.data.categories);
      }
    } catch (err) {
      console.error("Fetch error:", err);
      showNotification("Failed to fetch categories", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!categoryName.trim() || !description.trim()) {
      showNotification("Please fill all fields", "error");
      return;
    }

    try {
      const res = await axios.post("https://job-service-f590.onrender.com/api/create-category", {
        name: categoryName.trim(),
        description: description.trim(),
      });

      if (res.data.success) {
        showNotification("Category Added Successfully! 🎉", "success");
        setCategoryName("");
        setDescription("");
        fetchCategories();
      }
    } catch (err) {
      console.error("Add error:", err);
      showNotification(err.response?.data?.message || "Server Error", "error");
    }
  };

  return (
    <div className="ac-container">
      
      {/* Notification */}
      {notification && (
        <div className={`ac-notification ac-notification-${notification.type}`}>
          <span>{notification.message}</span>
          <button onClick={() => setNotification(null)}>×</button>
        </div>
      )}

      {/* Header */}
      <div className="ac-header">
        <div className="ac-header-left">
          <div className="ac-header-icon">
            <Layers size={28} />
          </div>
          <div>
            <h1 className="ac-page-title">Category Management</h1>
            <p className="ac-page-subtitle">Create and organize job categories</p>
          </div>
        </div>
        <div className="ac-header-right">
          <button 
            className={`ac-toggle-btn ${!showAddForm ? 'active' : ''}`}
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? '− Hide Form' : '+ Show Form'}
          </button>
          <span className="ac-total-badge">
            <span className="ac-total-number">{categories.length}</span>
            <span className="ac-total-label">Categories</span>
          </span>
        </div>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <div className="ac-form-card">
          <div className="ac-form-header">
            <Plus size={20} className="ac-form-icon" />
            <h2>Add New Category</h2>
          </div>
          <form onSubmit={handleSubmit} className="ac-form">
            <div className="ac-form-row">
              <div className="ac-form-group">
                <label>Category Name <span className="ac-required">*</span></label>
                <input
                  type="text"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  placeholder="e.g., Technology, Finance, Healthcare"
                  className="ac-input"
                  required
                />
              </div>
              <div className="ac-form-group">
                <label>Description <span className="ac-required">*</span></label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief description about this category"
                  className="ac-textarea"
                  rows="2"
                  required
                />
              </div>
            </div>
            <button type="submit" className="ac-submit-btn">
              <Plus size={18} />
              Add Category
            </button>
          </form>
        </div>
      )}

      {/* Categories List */}
     
    </div>
  );
};

export default AdminCategory;