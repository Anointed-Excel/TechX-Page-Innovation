const express = require("express");
const adminRouter = express.Router();

// import functions from adminController
const { createSuperAdmin, createAdmin, verifyEmail, resendEmail, logIn, forgotPassword, verifyResetEmail, deleteAdmin } = require("../controllers/adminController");
const { authMiddleware, adminMiddleware, superAdminMiddleware } = require("../utils/authMiddleware");

// define authentication routes
adminRouter.post('/signup', createSuperAdmin);
adminRouter.post('/create-admin', authMiddleware, adminMiddleware, superAdminMiddleware, createAdmin);
adminRouter.get('/verify-email', verifyEmail);
adminRouter.post('/resend-email', resendEmail);
adminRouter.post('/login', logIn);
adminRouter.post('/forgot-password', forgotPassword);
adminRouter.post('/reset-password/:token', verifyResetEmail);
adminRouter.delete('/delete-admin/:id', authMiddleware, adminMiddleware, superAdminMiddleware, deleteAdmin);


module.exports = adminRouter;
