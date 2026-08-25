import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import Nav from './Nav';
import RecentJob from './RecentJob';
import { 
  Search, MapPin, Briefcase, Sparkles, ArrowRight, 
  Layers, Users, Laptop, Settings, Box, X, Loader2 
} from "lucide-react";
import '../styling/content.css';

export default function Content() {
  // ===== STATES =====
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTitle, setSearchTitle] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);

  // ===== CATEGORIES WITH ICONS =====
  const categories = [
    { id: 1, title: 'Digital Marketing', icon: <Layers size={24} /> },
    { id: 2, title: 'Human Resources', icon: <Users size={24} /> },
    { id: 3, title: 'Information Technology', icon: <Laptop size={24} /> },
    { id: 4, title: 'Operations', icon: <Settings size={24} /> },
    { id: 5, title: 'Product Management', icon: <Box size={24} /> },
  ];

  // ===== FETCH JOBS =====
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch("https://job-service-f590.onrender.com/api/jobs");
        const data = await res.json();
        setJobs(data.jobs || []);
        setFilteredJobs(data.jobs || []);
      } catch (err) {
        console.log("Error fetching jobs:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  // ===== SEARCH & FILTER LOGIC =====
  useEffect(() => {
    let result = jobs;

    // Filter by search title
    if (searchTitle.trim()) {
      result = result.filter(job =>
        job.title?.toLowerCase().includes(searchTitle.toLowerCase()) ||
        job.skill?.toLowerCase().includes(searchTitle.toLowerCase())
      );
    }

    // Filter by search location
    if (searchLocation.trim()) {
      result = result.filter(job =>
        job.location?.toLowerCase().includes(searchLocation.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory) {
      result = result.filter(job =>
        job.category?.toLowerCase() === selectedCategory.toLowerCase() ||
        job.title?.toLowerCase().includes(selectedCategory.toLowerCase())
      );
    }

    setFilteredJobs(result);
  }, [searchTitle, searchLocation, selectedCategory, jobs]);

  // ===== HANDLE CATEGORY CLICK =====
  const handleCategoryClick = (category) => {
    if (selectedCategory === category.title) {
      setSelectedCategory(null); // Deselect if already selected
    } else {
      setSelectedCategory(category.title);
    }
  };

  // ===== CLEAR SEARCH =====
  const clearSearch = () => {
    setSearchTitle("");
    setSearchLocation("");
    setSelectedCategory(null);
  };

  // ===== GET CATEGORY COUNT =====
  const getCategoryCount = (categoryTitle) => {
    return jobs.filter(job => 
      job.category?.toLowerCase() === categoryTitle.toLowerCase() ||
      job.title?.toLowerCase().includes(categoryTitle.toLowerCase())
    ).length;
  };

  return (
    <div className="hm-home-wrapper">
      <Nav />
      
      {/* ===== HERO SECTION ===== */}
      <header className="hm-hero">
        <div className="hm-hero-content">
          <span className="hm-badge">
            <Sparkles size={14} /> AI-Powered Job Board
          </span>
          <h1 className="hm-hero-title">
            Discover Your Next <span className="hm-text-gradient">Career Move</span>
          </h1>
          <p className="hm-hero-subtitle">
            Explore thousands of job opportunities or find the elite talent your company needs.
          </p>
          
          {/* ===== SEARCH BOX ===== */}
          <div className="hm-search-box">
            <div className="hm-search-group">
              <div className="hm-input-with-icon">
                <Search size={18} className="hm-search-icon" />
                <input 
                  type="text" 
                  placeholder="Job Title, Skills, or Keywords..." 
                  value={searchTitle}
                  onChange={(e) => setSearchTitle(e.target.value)}
                />
                {searchTitle && (
                  <button 
                    className="hm-clear-btn"
                    onClick={() => setSearchTitle("")}
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
              <div className="hm-divider"></div>
              <div className="hm-input-with-icon">
                <MapPin size={18} className="hm-search-icon" />
                <input 
                  type="text" 
                  placeholder="Company or Location..." 
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                />
                {searchLocation && (
                  <button 
                    className="hm-clear-btn"
                    onClick={() => setSearchLocation("")}
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
              <button className="hm-search-btn">
                <Search size={16} /> Search
              </button>
            </div>
          </div>

          {/* ===== ACTIVE FILTERS ===== */}
          {(searchTitle || searchLocation || selectedCategory) && (
            <div className="hm-active-filters">
              <span className="hm-filter-label">Active Filters:</span>
              {searchTitle && (
                <span className="hm-filter-tag">
                  {searchTitle}
                  <button onClick={() => setSearchTitle("")}>
                    <X size={14} />
                  </button>
                </span>
              )}
              {searchLocation && (
                <span className="hm-filter-tag">
                  {searchLocation}
                  <button onClick={() => setSearchLocation("")}>
                    <X size={14} />
                  </button>
                </span>
              )}
              {selectedCategory && (
                <span className="hm-filter-tag hm-filter-category">
                  {selectedCategory}
                  <button onClick={() => setSelectedCategory(null)}>
                    <X size={14} />
                  </button>
                </span>
              )}
              <button className="hm-clear-filters" onClick={clearSearch}>
                Clear All
              </button>
            </div>
          )}

          {/* ===== HERO ACTIONS ===== */}
          <div className="hm-hero-actions">
            <button className="hm-btn hm-btn-primary">
              <Briefcase size={16} /> Looking For Jobs
            </button>
            <Link className="hm-btn hm-btn-secondary" to={'/job-seeker'}>
              Hire Talent <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      {/* ===== FLOATING AI ASSISTANT ===== */}
      <a href="/aichatbox" className="hm-ai-assistant">
        <div className="hm-ai-icon-box">
          <Sparkles size={20} className="hm-sparkle-anime" />
        </div>
        <div className="hm-ai-text">
          <span>AI Assistant</span>
          <small>Ask me anything</small>
        </div>
      </a>

      {/* ===== CATEGORIES SECTION ===== */}
      <section className="hm-categories-section">
        <div className="hm-container">
          <div className="hm-section-header">
            <h2 className="hm-section-title">Popular Job Categories</h2>
            <p className="hm-section-subtitle">
              Live jobs uploaded across major corporate functional areas
            </p>
          </div>
          
          <div className="hm-categories-grid">
            {categories.map((cat) => {
              const count = getCategoryCount(cat.title);
              const isActive = selectedCategory === cat.title;
              
              return (
                <div 
                  key={cat.id} 
                  className={`hm-category-card ${isActive ? 'active' : ''}`}
                  onClick={() => handleCategoryClick(cat)}
                >
                  <div className="hm-cat-icon-wrapper">{cat.icon}</div>
                  <h3 className="hm-category-card-title">{cat.title}</h3>
                  <span className="hm-category-card-count">
                    {count} Open Position{count > 1 ? 's' : ''}
                  </span>
                  {isActive && (
                    <span className="hm-category-active-badge">Active</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== RECENT JOBS SECTION ===== */}
      <section className="hm-recent-jobs-section">
        <div className="hm-container">
          <div className="hm-section-header">
            <div className="hm-section-header-left">
              <h2 className="hm-section-title">Featured & Recent Jobs</h2>
              <p className="hm-section-subtitle">
                {filteredJobs.length} job{filteredJobs.length > 1 ? 's' : ''} found
              </p>
            </div>
            {(searchTitle || searchLocation || selectedCategory) && (
              <span className="hm-result-badge">
                {filteredJobs.length} results
              </span>
            )}
          </div>
          
          <div className="hm-jobs-list-wrapper">
            {loading ? (
              // ===== SKELETON LOADER =====
              <div className="hm-skeleton-container">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="hm-skeleton-card">
                    <div className="hm-skeleton-line hm-skeleton-title"></div>
                    <div className="hm-skeleton-line hm-skeleton-subtitle"></div>
                    <div className="hm-skeleton-line hm-skeleton-location"></div>
                  </div>
                ))}
              </div>
            ) : filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <RecentJob key={job._id} job={job} />
              ))
            ) : (
              // ===== EMPTY STATE =====
              <div className="hm-empty-state">
                <Briefcase size={48} className="hm-empty-icon" />
                <h3>No Jobs Found</h3>
                <p>
                  {selectedCategory 
                    ? `No jobs found in "${selectedCategory}" category. Try clearing filters.` 
                    : "No jobs match your search criteria. Try adjusting your filters."}
                </p>
                <button className="hm-empty-btn" onClick={clearSearch}>
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}