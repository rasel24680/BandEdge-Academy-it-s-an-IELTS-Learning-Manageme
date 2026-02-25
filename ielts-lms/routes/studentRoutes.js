const express = require('express');
const studentController = require('../controllers/studentController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.get('/dashboard', authMiddleware, studentController.getDashboard);
router.get('/courses', authMiddleware, studentController.getEnrolledCourses);
router.post('/enroll', authMiddleware, studentController.enrollCourse);

module.exports = router;
