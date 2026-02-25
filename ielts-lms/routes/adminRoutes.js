const express = require('express');
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/auth');
const adminMiddleware = require('../middleware/admin');
const upload = require('../middleware/upload');

const router = express.Router();

router.get('/students', authMiddleware, adminMiddleware, adminController.getStudents);
router.get('/courses', authMiddleware, adminMiddleware, adminController.getAllCourses);
router.get('/enrollments', authMiddleware, adminMiddleware, adminController.getEnrollments);

router.post('/course/create', authMiddleware, adminMiddleware, adminController.createCourse);
router.put('/course/:courseId', authMiddleware, adminMiddleware, adminController.updateCourse);
router.delete('/course/:courseId', authMiddleware, adminMiddleware, adminController.deleteCourse);

router.post('/material/upload', authMiddleware, adminMiddleware, upload.single('file'), adminController.uploadMaterial);

router.post('/assignment/create', authMiddleware, adminMiddleware, adminController.createAssignment);
router.get('/assignment/:assignmentId/submissions', authMiddleware, adminMiddleware, adminController.getAssignmentSubmissions);
router.put('/submission/:submissionId/feedback', authMiddleware, adminMiddleware, adminController.submitFeedback);

router.post('/mock-test/create', authMiddleware, adminMiddleware, adminController.createMockTest);

module.exports = router;
