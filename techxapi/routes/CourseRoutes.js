const express = require("express");
const courseRouter = express.Router();

// import functions from authController
const {  getAllCourses, getCourse, uploadCourse, editCourse, deleteCourse } = require("../controllers/courseController");
const { authMiddleware, adminMiddleware, superAdminMiddleware } = require("../utils/authMiddleware");


// define authentication routes
courseRouter.get('/', authMiddleware, getAllCourses);
courseRouter.get('/:courseId', authMiddleware, getCourse);
courseRouter.post('/upload-course', authMiddleware, adminMiddleware, uploadCourse);
courseRouter.patch('/:courseId/edit-course-details', authMiddleware, adminMiddleware, editCourse);
courseRouter.delete('/:courseId/delete-course', authMiddleware, adminMiddleware, deleteCourse);


module.exports = courseRouter;

