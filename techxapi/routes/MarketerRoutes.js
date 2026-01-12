const express = require("express");
const marketerRouter = express.Router();

// import functions from marketerController
const {  getAllMarketers, getMarketer, editMarketerDetails, changePassword, getReferredStudentsWithDetails } = require("../controllers/marketerController");
const { authMiddleware, adminMiddleware, superAdminMiddleware } = require("../utils/authMiddleware");

// define the routes
marketerRouter.get('/', authMiddleware, adminMiddleware, getAllMarketers);
marketerRouter.get('/:id', authMiddleware, getMarketer);
marketerRouter.patch('/:id/edit-details',authMiddleware, editMarketerDetails);
marketerRouter.patch('/:id/change-password', authMiddleware, changePassword);
marketerRouter.get('/:id/dashboard', authMiddleware, getReferredStudentsWithDetails);

module.exports = marketerRouter;

