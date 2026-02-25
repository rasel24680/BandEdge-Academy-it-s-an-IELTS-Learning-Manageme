const Course = require('../models/Course');
const Material = require('../models/Material');
const { Assignment, AssignmentSubmission } = require('../models/Assignment');
const { MockTest, MockTestAttempt } = require('../models/MockTest');

const CourseController = {
  async getAllCourses(req, res) {
    try {
      const courses = await Course.findAll();
      res.json(courses);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error fetching courses' });
    }
  },

  async getCourseById(req, res) {
    try {
      const { courseId } = req.params;
      const course = await Course.findById(courseId);
      if (!course) {
        return res.status(404).json({ message: 'Course not found' });
      }
      res.json(course);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error fetching course' });
    }
  },

  async getCoursesByModule(req, res) {
    try {
      const { module } = req.params;
      const courses = await Course.findByModule(module);
      res.json(courses);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error fetching courses' });
    }
  },

  async getMaterials(req, res) {
    try {
      const { courseId } = req.params;
      const materials = await Material.findByCourse(courseId);
      res.json(materials);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error fetching materials' });
    }
  },

  async getAssignments(req, res) {
    try {
      const { courseId } = req.params;
      const assignments = await Assignment.findByCourse(courseId);
      res.json(assignments);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error fetching assignments' });
    }
  },

  async submitAssignment(req, res) {
    try {
      const { assignmentId } = req.params;
      const studentId = req.session.user.id;
      const { submissionText } = req.body;
      
      let submissionFile = null;
      if (req.file) {
        submissionFile = `/uploads/${req.file.filename}`;
      }

      if (!submissionText && !submissionFile) {
        return res.status(400).json({ message: 'Please provide submission text or file' });
      }

      await AssignmentSubmission.submit(assignmentId, studentId, submissionFile, submissionText || '');
      res.json({ message: 'Assignment submitted successfully' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error submitting assignment' });
    }
  },

  async getStudentAssignments(req, res) {
    try {
      const studentId = req.session.user.id;
      const submissions = await AssignmentSubmission.findByStudent(studentId);
      res.json(submissions);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error fetching assignments' });
    }
  },

  async getMockTests(req, res) {
    try {
      const { courseId } = req.params;
      const tests = await MockTest.findByCourse(courseId);
      res.json(tests);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error fetching mock tests' });
    }
  },

  async startMockTest(req, res) {
    try {
      const { mockTestId } = req.params;
      const studentId = req.session.user.id;

      const result = await MockTestAttempt.create(mockTestId, studentId);
      res.json({ message: 'Mock test started', attemptId: result.insertId });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error starting mock test' });
    }
  },

  async getStudentMockTests(req, res) {
    try {
      const studentId = req.session.user.id;
      const attempts = await MockTestAttempt.findByStudent(studentId);
      res.json(attempts);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error fetching mock tests' });
    }
  }
};

module.exports = CourseController;
