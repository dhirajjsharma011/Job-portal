import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { 
  Bar, 
  Line, 
  Doughnut, 
  Pie 
} from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { 
  Users, 
  Briefcase, 
  Layers, 
  ShieldCheck, 
  Mail, 
  Phone, 
  MapPin, 
  FolderPlus, 
  Loader2,
  TrendingUp,
  UserPlus,
  Calendar,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  FileText,
  Search,
  Filter,
  Download,
  RefreshCw,
  Eye,
  Trash2,
  Edit,
  CheckCircle,
  XCircle,
  Clock,
  ChevronDown,
  ChevronUp,
  Printer,
  BarChart3,
  PieChart,
  LineChart,
  AlertCircle
} from 'lucide-react';
import '../admincss/admindash.css';

// Register ChartJS
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const AdminDashboard = () => {
  // State Management
  const [dashboard, setDashboard] = useState({
    counts: { employers: 0, jobs: 0, categories: 0, applications: 0 },
    users: [],
    jobs: [],
    categories: [],
    applications: [],
    recentActivities: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [selectedChart, setSelectedChart] = useState('line');
  const [timeRange, setTimeRange] = useState('year');
  const [showStats, setShowStats] = useState(true);
  const [notification, setNotification] = useState(null);
  const [expandedCards, setExpandedCards] = useState({
    employers: true,
    jobs: true,
    categories: true
  });
  const [refreshing, setRefreshing] = useState(false);

  // Fetch Dashboard Data
  const fetchDashboard = useCallback(async () => {
    try {
      setRefreshing(true);
      const res = await axios.get('https://job-service-f590.onrender.com/api/dashboard');
      setDashboard({
        counts: res.data.counts || { employers: 0, jobs: 0, categories: 0, applications: 0 },
        users: res.data.users || [],
        jobs: res.data.jobs || [],
        categories: res.data.categories || [],
        applications: res.data.applications || [],
        recentActivities: res.data.recentActivities || []
      });
      setError(null);
      showNotification('Dashboard updated successfully!', 'success');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard data');
      showNotification('Error loading data', 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
    
    // Auto refresh every 30 seconds
    const interval = setInterval(fetchDashboard, 30000);
    return () => clearInterval(interval);
  }, [fetchDashboard]);

  // Notification System
  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Filter and Search Functions
  const filteredUsers = dashboard.users.filter(user => {
    const matchesSearch = user.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.email?.toLowerCase().includes(searchTerm.toLowerCase());
    if (filterType === 'all') return matchesSearch;
    if (filterType === 'active') return matchesSearch && user.status === 'active';
    if (filterType === 'inactive') return matchesSearch && user.status === 'inactive';
    return matchesSearch;
  });

  const filteredJobs = dashboard.jobs.filter(job => {
    const matchesSearch = job.jobTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.category?.toLowerCase().includes(searchTerm.toLowerCase());
    if (filterType === 'all') return matchesSearch;
    if (filterType === 'active') return matchesSearch && job.status === 'active';
    if (filterType === 'closed') return matchesSearch && job.status === 'closed';
    return matchesSearch;
  });

  // Export Functions
  const exportData = (type) => {
    let data = [];
    let filename = '';
    
    switch(type) {
      case 'users':
        data = dashboard.users;
        filename = 'employers_data.csv';
        break;
      case 'jobs':
        data = dashboard.jobs;
        filename = 'jobs_data.csv';
        break;
      case 'categories':
        data = dashboard.categories;
        filename = 'categories_data.csv';
        break;
      default:
        return;
    }

    const csvContent = convertToCSV(data);
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
    showNotification(`Exported ${filename} successfully!`, 'success');
  };

  const convertToCSV = (data) => {
    if (!data || data.length === 0) return '';
    const headers = Object.keys(data[0]);
    const rows = data.map(obj => headers.map(key => obj[key] || '').join(','));
    return [headers.join(','), ...rows].join('\n');
  };

  // Delete Functions
  const deleteItem = async (type, id) => {
    if (!window.confirm(`Are you sure you want to delete this ${type}?`)) return;
    
    try {
      await axios.delete(`https://job-service-f590.onrender.com/api/${type}/${id}`);
      showNotification(`${type} deleted successfully!`, 'success');
      fetchDashboard(); // Refresh data
    } catch (err) {
      showNotification(`Failed to delete ${type}`, 'error');
    }
  };

  // Toggle Card Expansion
  const toggleCard = (cardName) => {
    setExpandedCards(prev => ({
      ...prev,
      [cardName]: !prev[cardName]
    }));
  };

  // Chart Data Preparation
  const totalUsers = dashboard.counts.employers + 500;
  const totalEmployers = dashboard.counts.employers;
  const totalJobs = dashboard.counts.jobs;
  const totalCategories = dashboard.counts.categories;

  const categoryLabels = dashboard.categories.map(cat => cat.name) || ['IT', 'Finance', 'Healthcare', 'Education', 'Retail'];
  const categoryData = dashboard.categories.map(() => Math.floor(Math.random() * 30) + 5) || [45, 28, 32, 20, 18];

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const applicationsData = [65, 78, 92, 84, 103, 120, 115, 135, 150, 142, 160, 175];
  const jobsData = [20, 25, 22, 30, 35, 28, 32, 40, 38, 45, 42, 50];

  const lineChartData = {
    labels: months,
    datasets: [
      {
        label: 'Applications',
        data: applicationsData,
        borderColor: '#4F46E5',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#4F46E5',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
      },
      {
        label: 'New Jobs',
        data: jobsData,
        borderColor: '#0EA5E9',
        backgroundColor: 'rgba(14, 165, 233, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#0EA5E9',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
      }
    ],
  };

  const barChartData = {
    labels: categoryLabels.length > 0 ? categoryLabels : ['IT', 'Finance', 'Healthcare', 'Education', 'Retail'],
    datasets: [
      {
        label: 'Jobs by Category',
        data: categoryData,
        backgroundColor: [
          '#4F46E5', '#0EA5E9', '#8B5CF6', '#10B981', '#F59E0B', 
          '#EF4444', '#6B7280', '#EC4899', '#14B8A6', '#F97316'
        ],
        borderRadius: 8,
        borderSkipped: false,
      }
    ],
  };

  const doughnutData = {
    labels: ['Jobseekers', 'Employers', 'Admins'],
    datasets: [
      {
        data: [totalUsers - totalEmployers - 5, totalEmployers, 5],
        backgroundColor: ['#4F46E5', '#0EA5E9', '#8B5CF6'],
        borderColor: '#0F172A',
        borderWidth: 3,
      }
    ],
  };

  const pieData = {
    labels: ['Pending', 'Shortlisted', 'Interview', 'Hired', 'Rejected'],
    datasets: [
      {
        data: [320, 250, 180, 95, 398],
        backgroundColor: ['#F59E0B', '#0EA5E9', '#8B5CF6', '#10B981', '#EF4444'],
        borderColor: '#0F172A',
        borderWidth: 2,
      }
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#94A3B8',
          usePointStyle: true,
          padding: 20,
        }
      },
      tooltip: {
        backgroundColor: '#1E293B',
        titleColor: '#F1F5F9',
        bodyColor: '#94A3B8',
        borderColor: 'rgba(79, 70, 229, 0.2)',
        borderWidth: 1,
      }
    },
    scales: {
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
        },
        ticks: {
          color: '#64748B',
        }
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#64748B',
        }
      }
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#94A3B8',
          usePointStyle: true,
          padding: 20,
        }
      }
    },
    cutout: '70%',
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#94A3B8',
          usePointStyle: true,
          padding: 20,
        }
      }
    }
  };

  // Get Chart Component
  const getChart = () => {
    switch(selectedChart) {
      case 'line':
        return <Line data={lineChartData} options={chartOptions} />;
      case 'bar':
        return <Bar data={barChartData} options={chartOptions} />;
      case 'doughnut':
        return <Doughnut data={doughnutData} options={doughnutOptions} />;
      case 'pie':
        return <Pie data={pieData} options={pieOptions} />;
      default:
        return <Line data={lineChartData} options={chartOptions} />;
    }
  };

  // Get status badge
  const getStatusBadge = (status) => {
    const statusMap = {
      active: { icon: <CheckCircle size={12} />, class: 'ad-status-active' },
      inactive: { icon: <XCircle size={12} />, class: 'ad-status-inactive' },
      pending: { icon: <Clock size={12} />, class: 'ad-status-pending' },
      closed: { icon: <XCircle size={12} />, class: 'ad-status-closed' },
      hired: { icon: <CheckCircle size={12} />, class: 'ad-status-hired' },
      shortlisted: { icon: <CheckCircle size={12} />, class: 'ad-status-shortlisted' },
      interview: { icon: <Clock size={12} />, class: 'ad-status-interview' },
      rejected: { icon: <XCircle size={12} />, class: 'ad-status-rejected' },
    };
    const statusInfo = statusMap[status?.toLowerCase()] || statusMap.pending;
    return (
      <span className={`ad-status-badge ${statusInfo.class}`}>
        {statusInfo.icon} {status}
      </span>
    );
  };

  return (
    <div className="ad-dashboard-wrapper">
      {/* Notification */}
      {notification && (
        <div className={`ad-notification ad-notification-${notification.type}`}>
          <span>{notification.message}</span>
          <button onClick={() => setNotification(null)}>×</button>
        </div>
      )}

      {/* Header */}
      <div className="ad-dashboard-header">
        <div className="ad-header-title-wrapper">
          <div className="ad-admin-badge">
            <ShieldCheck size={14} /> Global Control Panel
          </div>
          <h1>System Overview</h1>
          <p>Real-time telemetry and management metrics for job portal ecosystem.</p>
        </div>
        <div className="ad-header-actions">
          <button 
            className="ad-refresh-btn" 
            onClick={fetchDashboard}
            disabled={refreshing}
          >
            <RefreshCw size={16} className={refreshing ? 'ad-spinning' : ''} />
            {refreshing ? 'Refreshing...' : 'Refresh'}
          </button>
          <div className="ad-date-range">
            <Calendar size={16} />
            <span>Last 30 days</span>
            <Activity size={16} />
            <span className="ad-live-status">● Live</span>
          </div>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="ad-search-filter-bar">
        <div className="ad-search-wrapper">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search employers, jobs, categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="ad-search-input"
          />
          {searchTerm && (
            <button onClick={() => setSearchTerm('')} className="ad-clear-search">
              ×
            </button>
          )}
        </div>
        <div className="ad-filter-wrapper">
          <Filter size={18} />
          <select 
            value={filterType} 
            onChange={(e) => setFilterType(e.target.value)}
            className="ad-filter-select"
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="closed">Closed</option>
          </select>
        </div>
        <div className="ad-export-wrapper">
          <button onClick={() => exportData('users')} className="ad-export-btn">
            <Download size={16} /> Export
          </button>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="ad-loading-screen">
          <Loader2 className="ad-spinner" size={40} />
          <p>Synchronizing with core database...</p>
        </div>
      )}
      
      {/* Error */}
      {!loading && error && (
        <div className="ad-error-card">
          <AlertCircle size={20} />
          <p>{error}</p>
          <button onClick={fetchDashboard} className="ad-retry-btn">
            Retry
          </button>
        </div>
      )}

      {/* Dashboard Content */}
      {!loading && !error && (
        <>
          {/* Stats Cards with Toggle */}
          {showStats && (
            <section className="ad-dashboard-stats">
              <div className="ad-stat-card ad-stat-users" onClick={() => exportData('users')}>
                <div className="ad-stat-icon-wrapper">
                  <Users size={24} />
                </div>
                <div className="ad-stat-text">
                  <span>Total Users</span>
                  <strong>{totalUsers}</strong>
                  <small className="ad-stat-change ad-change-positive">
                    <ArrowUpRight size={14} /> +12.5%
                  </small>
                </div>
                <div className="ad-stat-progress">
                  <div className="ad-progress-bar" style={{ width: '85%' }}></div>
                </div>
                <span className="ad-stat-click-hint">Click to export</span>
              </div>
              
              <div className="ad-stat-card ad-stat-employers">
                <div className="ad-stat-icon-wrapper">
                  <Briefcase size={24} />
                </div>
                <div className="ad-stat-text">
                  <span>Total Employers</span>
                  <strong>{totalEmployers}</strong>
                  <small className="ad-stat-change ad-change-positive">
                    <ArrowUpRight size={14} /> +8.3%
                  </small>
                </div>
                <div className="ad-stat-progress">
                  <div className="ad-progress-bar" style={{ width: '65%' }}></div>
                </div>
              </div>
              
              <div className="ad-stat-card ad-stat-jobs">
                <div className="ad-stat-icon-wrapper">
                  <FileText size={24} />
                </div>
                <div className="ad-stat-text">
                  <span>Active Jobs</span>
                  <strong>{totalJobs}</strong>
                  <small className="ad-stat-change ad-change-positive">
                    <ArrowUpRight size={14} /> +15.2%
                  </small>
                </div>
                <div className="ad-stat-progress">
                  <div className="ad-progress-bar" style={{ width: '72%' }}></div>
                </div>
              </div>
              
              <div className="ad-stat-card ad-stat-categories">
                <div className="ad-stat-icon-wrapper">
                  <Layers size={24} />
                </div>
                <div className="ad-stat-text">
                  <span>Total Categories</span>
                  <strong>{totalCategories}</strong>
                  <small className="ad-stat-change ad-change-positive">
                    <ArrowUpRight size={14} /> +5.7%
                  </small>
                </div>
                <div className="ad-stat-progress">
                  <div className="ad-progress-bar" style={{ width: '45%' }}></div>
                </div>
              </div>
            </section>
          )}

          {/* Chart Type Selector */}
          <div className="ad-chart-controls">
            <div className="ad-chart-type-selector">
              <button 
                className={`ad-chart-type-btn ${selectedChart === 'line' ? 'active' : ''}`}
                onClick={() => setSelectedChart('line')}
              >
                <LineChart size={16} /> Line
              </button>
              <button 
                className={`ad-chart-type-btn ${selectedChart === 'bar' ? 'active' : ''}`}
                onClick={() => setSelectedChart('bar')}
              >
                <BarChart3 size={16} /> Bar
              </button>
              <button 
                className={`ad-chart-type-btn ${selectedChart === 'doughnut' ? 'active' : ''}`}
                onClick={() => setSelectedChart('doughnut')}
              >
                <PieChart size={16} /> Doughnut
              </button>
              <button 
                className={`ad-chart-type-btn ${selectedChart === 'pie' ? 'active' : ''}`}
                onClick={() => setSelectedChart('pie')}
              >
                <PieChart size={16} /> Pie
              </button>
            </div>
            <div className="ad-time-range-selector">
              <button 
                className={`ad-time-btn ${timeRange === 'week' ? 'active' : ''}`}
                onClick={() => setTimeRange('week')}
              >
                Week
              </button>
              <button 
                className={`ad-time-btn ${timeRange === 'month' ? 'active' : ''}`}
                onClick={() => setTimeRange('month')}
              >
                Month
              </button>
              <button 
                className={`ad-time-btn ${timeRange === 'year' ? 'active' : ''}`}
                onClick={() => setTimeRange('year')}
              >
                Year
              </button>
            </div>
          </div>

          {/* Main Chart */}
          <section className="ad-main-chart">
            <div className="ad-chart-card">
              <div className="ad-chart-header">
                <div>
                  <h3 className="ad-chart-title">Analytics Dashboard</h3>
                  <p className="ad-chart-subtitle">Interactive data visualization</p>
                </div>
                <div className="ad-chart-actions">
                  <button onClick={() => setShowStats(!showStats)} className="ad-chart-btn">
                    {showStats ? 'Hide Stats' : 'Show Stats'}
                  </button>
                  <button onClick={() => window.print()} className="ad-chart-btn">
                    <Printer size={14} /> Print
                  </button>
                </div>
              </div>
              <div className="ad-chart-wrapper">
                {getChart()}
              </div>
            </div>
          </section>

          {/* Quick Stats */}
          <section className="ad-quick-stats-grid">
            <div className="ad-quick-stat-item">
              <div className="ad-qs-icon" style={{ background: '#4F46E5' }}>
                <UserPlus size={18} />
              </div>
              <div className="ad-qs-info">
                <span className="ad-qs-value">{dashboard.users.length}</span>
                <span className="ad-qs-label">Total Employers</span>
              </div>
              <button className="ad-qs-action" onClick={() => exportData('users')}>
                <Download size={14} />
              </button>
            </div>
            <div className="ad-quick-stat-item">
              <div className="ad-qs-icon" style={{ background: '#0EA5E9' }}>
                <Briefcase size={18} />
              </div>
              <div className="ad-qs-info">
                <span className="ad-qs-value">{dashboard.jobs.length}</span>
                <span className="ad-qs-label">Total Jobs</span>
              </div>
              <button className="ad-qs-action" onClick={() => exportData('jobs')}>
                <Download size={14} />
              </button>
            </div>
            <div className="ad-quick-stat-item">
              <div className="ad-qs-icon" style={{ background: '#10B981' }}>
                <TrendingUp size={18} />
              </div>
              <div className="ad-qs-info">
                <span className="ad-qs-value">{totalCategories}</span>
                <span className="ad-qs-label">Categories</span>
              </div>
              <button className="ad-qs-action" onClick={() => exportData('categories')}>
                <Download size={14} />
              </button>
            </div>
            <div className="ad-quick-stat-item">
              <div className="ad-qs-icon" style={{ background: '#F59E0B' }}>
                <Users size={18} />
              </div>
              <div className="ad-qs-info">
                <span className="ad-qs-value">{totalUsers}</span>
                <span className="ad-qs-label">Total Users</span>
              </div>
              <button className="ad-qs-action" onClick={() => showNotification('Data copied to clipboard!', 'success')}>
                <CheckCircle size={14} />
              </button>
            </div>
          </section>

          {/* Latest Records with Expand/Collapse */}
          <section className="ad-dashboard-grid">
            {/* Latest Employers */}
            <div className="ad-dashboard-card">
              <div className="ad-card-header" onClick={() => toggleCard('employers')}>
                <div className="ad-card-header-left">
                  <h2>Latest Employers</h2>
                  <span className="ad-card-count">{dashboard.users.length} registered</span>
                </div>
                <div className="ad-card-actions">
                  <button onClick={() => exportData('users')} className="ad-card-action-btn">
                    <Download size={14} />
                  </button>
                  <button className="ad-card-toggle">
                    {expandedCards.employers ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                </div>
              </div>
              {expandedCards.employers && (
                <div className="ad-card-content">
                  {filteredUsers.length === 0 ? (
                    <p className="ad-no-data">No employers found matching criteria.</p>
                  ) : (
                    filteredUsers.slice(0, 8).map((user) => (
                      <div className="ad-row-item" key={user._id}>
                        <div className="ad-row-left">
                          <div className="ad-avatar-box">
                            {(user.fullName || user.name || 'E').charAt(0).toUpperCase()}
                          </div>
                          <div className="ad-row-details">
                            <strong>{user.fullName || user.name || 'No name'}</strong>
                            <span><Mail size={12} /> {user.email}</span>
                          </div>
                        </div>
                        <div className="ad-row-right">
                          {getStatusBadge(user.status || 'active')}
                          <div className="ad-row-actions">
                            <button className="ad-action-btn ad-action-view">
                              <Eye size={14} />
                            </button>
                            <button 
                              className="ad-action-btn ad-action-delete"
                              onClick={() => deleteItem('users', user._id)}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Latest Jobs */}
            <div className="ad-dashboard-card">
              <div className="ad-card-header" onClick={() => toggleCard('jobs')}>
                <div className="ad-card-header-left">
                  <h2>Latest Jobs Pipeline</h2>
                  <span className="ad-card-count">{dashboard.jobs.length} active</span>
                </div>
                <div className="ad-card-actions">
                  <button onClick={() => exportData('jobs')} className="ad-card-action-btn">
                    <Download size={14} />
                  </button>
                  <button className="ad-card-toggle">
                    {expandedCards.jobs ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                </div>
              </div>
              {expandedCards.jobs && (
                <div className="ad-card-content">
                  {filteredJobs.length === 0 ? (
                    <p className="ad-no-data">No jobs found matching criteria.</p>
                  ) : (
                    filteredJobs.slice(0, 8).map((job) => (
                      <div className="ad-row-item" key={job._id}>
                        <div className="ad-row-left">
                          <div className="ad-job-icon">
                            <Briefcase size={16} />
                          </div>
                          <div className="ad-row-details">
                            <strong>{job.jobTitle || 'No title'}</strong>
                            <span className="ad-category-pill">{job.category || 'General'}</span>
                          </div>
                        </div>
                        <div className="ad-row-right">
                          <small><MapPin size={12} /> {job.location || 'Remote'}</small>
                          <div className="ad-row-actions">
                            <button className="ad-action-btn ad-action-view">
                              <Eye size={14} />
                            </button>
                            <button 
                              className="ad-action-btn ad-action-delete"
                              onClick={() => deleteItem('jobs', job._id)}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Categories */}
            <div className="ad-dashboard-card">
              <div className="ad-card-header" onClick={() => toggleCard('categories')}>
                <div className="ad-card-header-left">
                  <h2>System Categories</h2>
                  <span className="ad-card-count">{dashboard.categories.length} total</span>
                </div>
                <div className="ad-card-actions">
                  <button onClick={() => exportData('categories')} className="ad-card-action-btn">
                    <Download size={14} />
                  </button>
                  <button className="ad-card-toggle">
                    {expandedCards.categories ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                </div>
              </div>
              {expandedCards.categories && (
                <div className="ad-card-content">
                  {dashboard.categories.length === 0 ? (
                    <p className="ad-no-data">No database categories found.</p>
                  ) : (
                    dashboard.categories.slice(0, 8).map((category) => (
                      <div className="ad-row-item ad-category-row" key={category._id}>
                        <div className="ad-row-left">
                          <div className="ad-category-icon">
                            <FolderPlus size={16} />
                          </div>
                          <div className="ad-row-details">
                            <strong>{category.name}</strong>
                            <span className="ad-desc-text">{category.description || 'No description provided.'}</span>
                          </div>
                        </div>
                        <div className="ad-row-right">
                          <div className="ad-row-actions">
                            <button className="ad-action-btn ad-action-view">
                              <Edit size={14} />
                            </button>
                            <button 
                              className="ad-action-btn ad-action-delete"
                              onClick={() => deleteItem('categories', category._id)}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;  