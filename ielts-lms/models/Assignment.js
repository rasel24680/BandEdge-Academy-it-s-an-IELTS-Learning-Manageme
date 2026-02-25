const pool = require('../config/database');

const Assignment = {
  async create(courseId, title, description, dueDate, createdBy) {
    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(
        'INSERT INTO assignments (course_id, title, description, due_date, created_by) VALUES (?, ?, ?, ?, ?)',
        [courseId, title, description, dueDate, createdBy]
      );
      connection.release();
      return result;
    } catch (error) {
      throw error;
    }
  },

  async findByCourse(courseId) {
    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(
        'SELECT * FROM assignments WHERE course_id = ? ORDER BY due_date DESC',
        [courseId]
      );
      connection.release();
      return rows;
    } catch (error) {
      throw error;
    }
  },

  async findById(id) {
    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(
        'SELECT * FROM assignments WHERE id = ?',
        [id]
      );
      connection.release();
      return rows[0];
    } catch (error) {
      throw error;
    }
  },

  async delete(id) {
    try {
      const connection = await pool.getConnection();
      await connection.execute('DELETE FROM assignments WHERE id = ?', [id]);
      connection.release();
      return true;
    } catch (error) {
      throw error;
    }
  }
};

const AssignmentSubmission = {
  async submit(assignmentId, studentId, submissionFile, submissionText) {
    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(
        'INSERT INTO assignment_submissions (assignment_id, student_id, submission_file, submission_text) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE submission_file=?, submission_text=?',
        [assignmentId, studentId, submissionFile, submissionText, submissionFile, submissionText]
      );
      connection.release();
      return result;
    } catch (error) {
      throw error;
    }
  },

  async findByAssignment(assignmentId) {
    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(
        'SELECT s.*, u.name as student_name, u.email FROM assignment_submissions s JOIN users u ON s.student_id = u.id WHERE s.assignment_id = ?',
        [assignmentId]
      );
      connection.release();
      return rows;
    } catch (error) {
      throw error;
    }
  },

  async findByStudent(studentId) {
    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(
        'SELECT s.*, a.title as assignment_title FROM assignment_submissions s JOIN assignments a ON s.assignment_id = a.id WHERE s.student_id = ?',
        [studentId]
      );
      connection.release();
      return rows;
    } catch (error) {
      throw error;
    }
  },

  async submitFeedback(submissionId, feedback, score, gradedBy) {
    try {
      const connection = await pool.getConnection();
      await connection.execute(
        'UPDATE assignment_submissions SET feedback = ?, score = ?, graded_by = ?, status = ? WHERE id = ?',
        [feedback, score, gradedBy, 'graded', submissionId]
      );
      connection.release();
      return true;
    } catch (error) {
      throw error;
    }
  }
};

module.exports = { Assignment, AssignmentSubmission };
