import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { 
  User, Mail, Phone, Calendar, FileText, Edit2, 
  GraduationCap, Briefcase, ExternalLink, CheckCircle, 
  Clock, XCircle, TrendingUp, Award, Eye, MapPin, Building 
} from "lucide-react";
import '../styling/Allcss.css';
import JobNav from "../components/JobNav";

export default function EmployerProfile() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  const [applications, setApplication] = useState([]);

  useEffect(() => {
    fetch(`https://job-service-f590.onrender.com/api/my-apply/${user.id}`)
      .then((res) => res.json())
      .then((data) => setApplication(data));
  }, [user.id]);

  // Status badge helper
  const getStatusConfig = (status) => {
    const statusMap = {
      'accepted': { icon: CheckCircle, label: 'Accepted', class: 'accepted' },
      'rejected': { icon: XCircle, label: 'Rejected', class: 'rejected' },
      'pending': { icon: Clock, label: 'Pending', class: 'pending' },
      'reviewing': { icon: Eye, label: 'Reviewing', class: 'reviewing' },
      'shortlisted': { icon: Award, label: 'Shortlisted', class: 'shortlisted' },
    };
    return statusMap[status?.toLowerCase()] || statusMap.pending;
  };

  // Stats
  const totalApps = applications.length;
  const acceptedApps = applications.filter(app => app.status?.toLowerCase() === 'accepted').length;
  const pendingApps = applications.filter(app => app.status?.toLowerCase() === 'pending' || !app.status).length;
  const acceptanceRate = totalApps > 0 ? Math.round((acceptedApps / totalApps) * 100) : 0;

  // Get recent applications (last 4)
  const recentApps = applications.slice(0, 4);

  return (
    <div>
      <JobNav />
      
      <div className="emp-dashboard-new">
        
        {/* LEFT - COMPACT PROFILE CARD */}
        <div className="emp-profile-compact">
          {/* Avatar & Name */}
          <div className="emp-profile-head">
            <div className="emp-avatar-small">
              {user?.photo ? (
                <img src={user?.photo} alt="profile" />
              ) : (
                <User size={32} />
              )}
            </div>
            <div className="emp-name-box">
              <h3>{user?.fullName || "User"}</h3>
              <span><Mail size={12} /> {user?.email}</span>
            </div>
          </div>

          {/* Quick Info */}
          <div className="emp-quick-info">
            <span><Phone size={12} /> {user?.contactNumber || "N/A"}</span>
            <span><Calendar size={12} /> Joined {new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span>
          </div>

          {/* Action Buttons - Horizontal Compact */}
          <div className="emp-actions-compact">
            <button className="emp-btn-sm emp-btn-primary" onClick={() => navigate("/editProfile")}>
              <Edit2 size={14} /> Edit
            </button>
            <button className="emp-btn-sm emp-btn-secondary" onClick={() => window.open(user?.resume)}>
              <FileText size={14} /> Resume
            </button>
            <button className="emp-btn-sm emp-btn-outline" onClick={() => navigate("/education")}>
              <GraduationCap size={14} /> Edu
            </button>
            <button className="emp-btn-sm emp-btn-outline" onClick={() => navigate("/experience")}>
              <Briefcase size={14} /> Exp
            </button>
          </div>

          {/* Mini Stats */}
          <div className="emp-mini-stats">
            <div className="emp-mini-stat">
              <span className="emp-mini-num">{totalApps}</span>
              <span className="emp-mini-label">Applied</span>
            </div>
            <div className="emp-mini-stat">
              <span className="emp-mini-num">{acceptedApps}</span>
              <span className="emp-mini-label">Hired</span>
            </div>
            <div className="emp-mini-stat">
              <span className="emp-mini-num">{acceptanceRate}%</span>
              <span className="emp-mini-label">Success</span>
            </div>
          </div>
        </div>

        {/* RIGHT - COMPACT JOB HISTORY CONTAINER */}
        <div className="emp-history-container">
          
          {/* Header with Stats */}
          <div className="emp-history-top">
            <div className="emp-history-title">
              <Briefcase size={18} />
              <h2>Applied Jobs</h2>
              <span className="emp-badge-count">{totalApps}</span>
            </div>
            <Link to="/applied-job" className="emp-view-link">
              View All <ExternalLink size={14} />
            </Link>
          </div>

          {/* Stats Row - Mini */}
          <div className="emp-history-stats">
            <span className="emp-hstat">
              <CheckCircle size={14} className="text-green" /> {acceptedApps} Accepted
            </span>
            <span className="emp-hstat">
              <Clock size={14} className="text-yellow" /> {pendingApps} Pending
            </span>
            <span className="emp-hstat">
              <TrendingUp size={14} className="text-purple" /> {acceptanceRate}% Rate
            </span>
          </div>

          {/* Job List - Compact Cards */}
          <div className="emp-job-list">
            {recentApps.length > 0 ? (
              recentApps.map((item) => {
                const StatusIcon = getStatusConfig(item.status).icon;
                const statusClass = getStatusConfig(item.status).class;
                const statusLabel = getStatusConfig(item.status).label;

                return (
                  <div key={item._id} className="emp-job-item">
                    <div className="emp-job-left">
                      <div className="emp-job-icon">
                        <Building size={16} />
                      </div>
                      <div className="emp-job-info">
                        <span className="emp-job-name">{item.jobTitle}</span>
                        <span className="emp-job-company">{item.companyName || 'Company'}</span>
                      </div>
                    </div>
                    <div className="emp-job-right">
                      <span className={`emp-status-tag ${statusClass}`}>
                        <StatusIcon size={11} />
                        {statusLabel}
                      </span>
                      <span className="emp-job-date">
                        {item.appliedDate ? new Date(item.appliedDate).toLocaleDateString('en-IN', { 
                          day: 'numeric', 
                          month: 'short' 
                        }) : 'Recent'}
                      </span>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="emp-empty-state">
                <Briefcase size={28} />
                <p>No applications yet</p>
                <span>Start your job search today!</span>
              </div>
            )}

            {totalApps > 4 && (
              <Link to="/applied-job" className="emp-show-more">
                +{totalApps - 4} more jobs
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}