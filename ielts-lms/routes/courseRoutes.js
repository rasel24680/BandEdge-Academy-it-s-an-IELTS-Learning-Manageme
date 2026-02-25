const express = require('express');
const courseController = require('../controllers/courseController');
const authMiddleware = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

router.get('/all', courseController.getAllCourses);
router.get('/module/:module', courseController.getCoursesByModule);
router.get('/:courseId', courseController.getCourseById);
router.get('/:courseId/materials', courseController.getMaterials);
router.get('/:courseId/assignments', courseController.getAssignments);
router.get('/:courseId/mock-tests', courseController.getMockTests);

router.post('/:assignmentId/submit', authMiddleware, upload.single('file'), courseController.submitAssignment);
router.get('/student/assignments', authMiddleware, courseController.getStudentAssignments);
router.post('/:mockTestId/start', authMiddleware, courseController.startMockTest);
router.get('/student/mock-tests', authMiddleware, courseController.getStudentMockTests);

module.exports = router;
