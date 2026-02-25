const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

const StudentController = {
  async getDashboard(req, res) {
    try {
      const studentId = req.session.user.id;
      const enrolledCourses = await Enrollment.findByStudent(studentId);
      res.json(enrolledCourses);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error fetching dashboard' });
    }
  },

  async enrollCourse(req, res) {
    try {
      const { courseId } = req.body;
      const studentId = req.session.user.id;

      // Check if already enrolled
      const existing = await Enrollment.findOne(studentId, courseId);
      if (existing) {
        return res.status(400).json({ message: 'Already enrolled in this course' });
      }

      await Enrollment.create(studentId, courseId);
      res.json({ message: 'Successfully enrolled in course' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error enrolling in course' });
    }
  },

  async getEnrolledCourses(req, res) {
    try {
      const studentId = req.session.user.id;
      const courses = await Enrollment.findByStudent(studentId);
      res.json(courses);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error fetching courses' });
    }
  }
};

module.exports = StudentController;
