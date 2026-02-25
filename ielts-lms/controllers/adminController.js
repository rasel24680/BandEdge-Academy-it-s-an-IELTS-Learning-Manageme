const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const Material = require('../models/Material');
const { Assignment, AssignmentSubmission } = require('../models/Assignment');
const { MockTest } = require('../models/MockTest');
const User = require('../models/User');

const AdminController = {
  async getStudents(req, res) {
    try {
      const students = await User.getAllStudents();
      res.json(students);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error fetching students' });
    }
  },

  async createCourse(req, res) {
    try {
      const { title, description, module, price, durationWeeks, level } = req.body;
      const instructorId = req.session.user.id;

      if (!title || !description || !module) {
        return res.status(400).json({ message: 'Missing required fields' });
      }

      const result = await Course.create(title, description, module, instructorId, price || 0, durationWeeks || 4, level || 'Beginner');
      res.json({ message: 'Course created successfully', courseId: result.insertId });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error creating course' });
    }
  },

  async updateCourse(req, res) {
    try {
      const { courseId } = req.params;
      const { title, description, module, price, durationWeeks, level } = req.body;

      const updateData = {};
      if (title) updateData.title = title;
      if (description) updateData.description = description;
      if (module) updateData.module = module;
      if (price !== undefined) updateData.price = price;
      if (durationWeeks) updateData.duration_weeks = durationWeeks;
      if (level) updateData.level = level;

      await Course.update(courseId, updateData);
      res.json({ message: 'Course updated successfully' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error updating course' });
    }
  },

  async deleteCourse(req, res) {
    try {
      const { courseId } = req.params;
      await Course.delete(courseId);
      res.json({ message: 'Course deleted successfully' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error deleting course' });
    }
  },

  async getAllCourses(req, res) {
    try {
      const courses = await Course.findAll();
      res.json(courses);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error fetching courses' });
    }
  },

  async getEnrollments(req, res) {
    try {
      const enrollments = await Enrollment.getAll();
      res.json(enrollments);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error fetching enrollments' });
    }
  },

  async uploadMaterial(req, res) {
    try {
      const { courseId, title, description } = req.body;
      const adminId = req.session.user.id;

      if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
      }

      const filePath = `/uploads/${req.file.filename}`;
      const fileType = req.file.mimetype.split('/')[0];

      await Material.create(courseId, title || req.file.originalname, description || '', filePath, fileType, adminId);
      res.json({ message: 'Material uploaded successfully' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error uploading material' });
    }
  },

  async createAssignment(req, res) {
    try {
      const { courseId, title, description, dueDate } = req.body;
      const adminId = req.session.user.id;

      if (!title || !description) {
        return res.status(400).json({ message: 'Missing required fields' });
      }

      const result = await Assignment.create(courseId, title, description, dueDate || null, adminId);
      res.json({ message: 'Assignment created successfully', assignmentId: result.insertId });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error creating assignment' });
    }
  },

  async getAssignmentSubmissions(req, res) {
    try {
      const { assignmentId } = req.params;
      const submissions = await AssignmentSubmission.findByAssignment(assignmentId);
      res.json(submissions);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error fetching submissions' });
    }
  },

  async submitFeedback(req, res) {
    try {
      const { submissionId } = req.params;
      const { feedback, score } = req.body;
      const adminId = req.session.user.id;

      if (score === undefined) {
        return res.status(400).json({ message: 'Score is required' });
      }

      await AssignmentSubmission.submitFeedback(submissionId, feedback || '', score, adminId);
      res.json({ message: 'Feedback submitted successfully' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error submitting feedback' });
    }
  },

  async createMockTest(req, res) {
    try {
      const { courseId, title, description, durationMinutes, totalMarks } = req.body;
      const adminId = req.session.user.id;

      if (!title) {
        return res.status(400).json({ message: 'Title is required' });
      }

      const result = await MockTest.create(
        courseId,
        title,
        description || '',
        durationMinutes || 60,
        totalMarks || 100,
        adminId
      );
      res.json({ message: 'Mock test created successfully', testId: result.insertId });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error creating mock test' });
    }
  }
};

module.exports = AdminController;
