const express = require("express");
const notificationRouter = express.Router();

// import functions notificationController
const {  sendNotification, getUserNotifications, markAsRead } = require("../controllers/notificationController");
const { authMiddleware, adminMiddleware, superAdminMiddleware } = require("../utils/authMiddleware");

// define the routes
notificationRouter.post('/', sendNotification);
notificationRouter.get('/:userModel/:userId', authMiddleware, getUserNotifications);
notificationRouter.put('/:userModel/:userId/:id', authMiddleware, markAsRead);


module.exports = notificationRouter;

