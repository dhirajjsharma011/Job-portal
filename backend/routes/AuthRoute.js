const express = require("express");

const {
  register,
  login,
  forgotPassword,
  resetPassword,
  JobRegister,
  updateProfile,
  adminLogin,
  registerAdmin,
  postJob,
  getAllJobs,
  getSingleJob,
  updateJob,
  deleteJob,
  getAllUsers,
  updateUser,
  deleteUser,
  dashboardData,
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
  getSingleUserzz,
  getSiteContent,
  updateSiteContent,
  Aichat,
  applyJob,
  getAllApplications,
  updateStatus,
  getApplication
} = require("../controller/AuthController");

const {getRegUser} = require('../controller/AuthController')

const router = express.Router();

// ===== AUTH ROUTES =====
router.post('/register', register)
router.post('/login', login)
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);
router.post('/jobregister', JobRegister);
router.put('/update-jobregister/:id', updateProfile)

// ===== ADMIN ROUTES =====
router.post('/admin-login', adminLogin);
router.post('/admin-register', registerAdmin); 

// ===== JOB ROUTES =====
router.post('/postjob', postJob);           
router.get('/jobs', getAllJobs);            
router.get('/jobs/:id', getSingleJob);      
router.put('/jobs/:id', updateJob);         
router.delete('/jobs/:id', deleteJob);      

// ===== USER ROUTES =====
router.get('/users', getAllUsers);
router.get('/users/:id', getSingleUserzz);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);

// ===== CATEGORY ROUTES =====
router.post('/create-category', createCategory);
router.get('/all-categories', getCategories);
router.put('/update-category/:id', updateCategory);
router.delete('/delete-category/:id', deleteCategory);

// ===== OTHER ROUTES =====
router.get('/dashboard', dashboardData);
router.get('/All-reg-user', getRegUser);
router.get('/site-content/:page', getSiteContent);
router.put('/site-content/:page', updateSiteContent);

// ===== AI ROUTE =====
router.post('/ai-chat', Aichat);

// ===== APPLICATION ROUTES =====
router.post('/applications', applyJob);
router.get('/applications', getAllApplications);
router.put('/applications/:id', updateStatus);
router.get('/my-apply/:userId', getApplication)

module.exports = router;