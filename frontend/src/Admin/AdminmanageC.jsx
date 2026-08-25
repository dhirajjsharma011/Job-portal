import React, { useState, useEffect } from "react";
import axios from "axios";
import { 
  Edit, 
  Trash2, 
  X, 
  Check, 
  Loader2, 
  RefreshCw,
  Layers,
  CheckCircle 
} from "lucide-react";
import "../admincss/adminmanage.css";

const AdminmanageC = () => {
  const [categoriesList, setCategoriesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [notification, setNotification] = useState(null);

  // Notification System
  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Fetch Categories
  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await axios.get("https://job-service-f590.onrender.com/api/all-categories");
      if (res.data.success) {
        setCategoriesList(res.data.categories);
      }
    } catch (err) {
      console.log("Categories load karne mein error:", err);
      showNotification("Failed to load categories", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Delete Category
  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) {
      return;
    }

    try {
      const res = await axios.delete(`https://job-service-f590.onrender.com/api/delete-category/${id}`);
      if (res.data.success) {
        showNotification(`"${name}" deleted successfully! 🗑️`, "success");
        fetchCategories();
      }
    } catch (err) {
      console.error("Delete error:", err);
      showNotification("Failed to delete category", "error");
    }
  };

  // Start Edit
  const startEdit = (category) => {
    setEditingId(category._id);
    setEditName(category.name);
    setEditDescription(category.description);
  };

  // Cancel Edit
  const cancelEdit = () => {
    setEditingId(null);
    setEditName("");
    setEditDescription("");
  };

  // Update Category
  const handleUpdate = async (id) => {
    if (!editName.trim() || !editDescription.trim()) {
      showNotification("Please fill all fields", "error");
      return;
    }

    try {
      const res = await axios.put(`https://job-service-f590.onrender.com/api/update-category/${id}`, {
        name: editName.trim(),
        description: editDescription.trim(),
      });

      if (res.data.success) {
        showNotification("Category updated successfully! ✏️", "success");
        setEditingId(null);
        setEditName("");
        setEditDescription("");
        fetchCategories();
      }
    } catch (err) {
      console.error("Update error:", err);
      showNotification("Failed to update category", "error");
    }
  };

  return (
    <div className="amc-container">
      
      {/* Notification */}
      {notification && (
        <div className={`amc-notification amc-notification-${notification.type}`}>
          <span>{notification.message}</span>
          <button onClick={() => setNotification(null)}>×</button>
        </div>
      )}

      {/* Header */}
      <div className="amc-header">
        <div className="amc-header-left">
          <div className="amc-header-icon">
            <Layers size={28} />
          </div>
          <div>
            <h1 className="amc-page-title">Manage <span>Categories</span></h1>
            <p className="amc-page-subtitle">View, edit and manage all job categories</p>
          </div>
        </div>
        <div className="amc-header-right">
          <span className="amc-total-badge">
            <span className="amc-total-number">{categoriesList.length}</span>
            <span className="amc-total-label">Categories</span>
          </span>
          <button onClick={fetchCategories} className="amc-refresh-btn" disabled={loading}>
            <RefreshCw size={16} className={loading ? 'amc-spinning' : ''} />
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>
      </div>

      {/* Category Cards View */}
      <div className="amc-cards-section">
        <div className="amc-cards-header">
          <h2>All Categories</h2>
          <span className="amc-cards-badge">{categoriesList.length} Categories</span>
        </div>

        {loading ? (
          <div className="amc-loading-state">
            <Loader2 className="amc-spinner" size={40} />
            <p>Loading categories...</p>
          </div>
        ) : categoriesList.length === 0 ? (
          <div className="amc-empty-state">
            <div className="amc-empty-icon">📂</div>
            <h3>No Categories Yet</h3>
            <p>Start by adding your first category</p>
          </div>
        ) : (
          <div className="amc-grid">
            {categoriesList.map((cat, index) => (
              <div key={cat._id || index} className="amc-category-card">
                <div className="amc-card-number">{index + 1}</div>
                <div className="amc-card-content">
                  <h3 className="amc-card-name">{cat.name}</h3>
                  <p className="amc-card-desc">{cat.description || 'No description provided.'}</p>
                </div>
                <div className="amc-card-icon">
                  <CheckCircle size={20} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <br />
      <br />

      {/* Table Card - Manage Categories */}
      <div className="amc-table-card">
        <div className="amc-table-header">
          <h2>Manage Categories</h2>
          <span className="amc-table-badge">Total: {categoriesList.length}</span>
        </div>

        {loading ? (
          <div className="amc-loading-state">
            <Loader2 className="amc-spinner" size={40} />
            <p>Loading categories...</p>
          </div>
        ) : categoriesList.length === 0 ? (
          <div className="amc-empty-state">
            <div className="amc-empty-icon">📂</div>
            <h3>No Categories Found</h3>
            <p>Start by adding your first category</p>
          </div>
        ) : (
          <div className="amc-table-wrapper">
            <table className="amc-data-table">
              <thead>
                <tr>
                  <th className="amc-col-sno">#</th>
                  <th className="amc-col-name">Category Name</th>
                  <th className="amc-col-desc">Description</th>
                  <th className="amc-col-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categoriesList.map((cat, index) => (
                  <tr 
                    key={cat._id || index} 
                    className={`amc-table-row ${editingId === cat._id ? 'amc-row-editing' : ''}`}
                  >
                    <td className="amc-col-sno">
                      <span className="amc-sno-badge">{index + 1}</span>
                    </td>
                    <td className="amc-col-name">
                      {editingId === cat._id ? (
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="amc-edit-input"
                          placeholder="Category name"
                        />
                      ) : (
                        <span className="amc-category-name">{cat.name}</span>
                      )}
                    </td>
                    <td className="amc-col-desc">
                      {editingId === cat._id ? (
                        <textarea
                          value={editDescription}
                          onChange={(e) => setEditDescription(e.target.value)}
                          className="amc-edit-textarea"
                          placeholder="Description"
                          rows="1"
                        />
                      ) : (
                        <span className="amc-category-desc">
                          {cat.description || 'No description provided.'}
                        </span>
                      )}
                    </td>
                    <td className="amc-col-actions">
                      <div className="amc-action-group">
                        {editingId === cat._id ? (
                          <>
                            <button
                              onClick={() => handleUpdate(cat._id)}
                              className="amc-action-btn amc-btn-save"
                              title="Save"
                            >
                              <Check size={16} />
                              <span>Save</span>
                            </button>
                            <button
                              onClick={cancelEdit}
                              className="amc-action-btn amc-btn-cancel"
                              title="Cancel"
                            >
                              <X size={16} />
                              <span>Cancel</span>
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => startEdit(cat)}
                              className="amc-action-btn amc-btn-edit"
                              title="Edit"
                            >
                              <Edit size={16} />
                              <span>Edit</span>
                            </button>
                            <button
                              onClick={() => handleDelete(cat._id, cat.name)}
                              className="amc-action-btn amc-btn-delete"
                              title="Delete"
                            >
                              <Trash2 size={16} />
                              <span>Delete</span>
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminmanageC;