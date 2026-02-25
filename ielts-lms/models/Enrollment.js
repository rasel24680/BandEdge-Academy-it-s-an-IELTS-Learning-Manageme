const pool = require('../config/database');

const Enrollment = {
  async create(studentId, courseId) {
    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(
        'INSERT INTO enrollments (student_id, course_id) VALUES (?, ?)',
        [studentId, courseId]
      );
      connection.release();
      return result;
    } catch (error) {
      throw error;
    }
  },

  async findByStudent(studentId) {
    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(
        'SELECT e.*, c.title, c.module, c.price, c.level FROM enrollments e JOIN courses c ON e.course_id = c.id WHERE e.student_id = ?',
        [studentId]
      );
      connection.release();
      return rows;
    } catch (error) {
      throw error;
    }
  },

  async findByCourse(courseId) {
    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(
        'SELECT e.*, u.name, u.email FROM enrollments e JOIN users u ON e.student_id = u.id WHERE e.course_id = ?',
        [courseId]
      );
      connection.release();
      return rows;
    } catch (error) {
      throw error;
    }
  },

  async findOne(studentId, courseId) {
    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(
        'SELECT * FROM enrollments WHERE student_id = ? AND course_id = ?',
        [studentId, courseId]
      );
      connection.release();
      return rows[0];
    } catch (error) {
      throw error;
    }
  },

  async updateProgress(studentId, courseId, progress) {
    try {
      const connection = await pool.getConnection();
      await connection.execute(
        'UPDATE enrollments SET progress = ? WHERE student_id = ? AND course_id = ?',
        [progress, studentId, courseId]
      );
      connection.release();
      return true;
    } catch (error) {
      throw error;
    }
  },

  async getAll() {
    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(
        'SELECT e.*, u.name as student_name, c.title as course_title FROM enrollments e JOIN users u ON e.student_id = u.id JOIN courses c ON e.course_id = c.id'
      );
      connection.release();
      return rows;
    } catch (error) {
      throw error;
    }
  }
};

module.exports = Enrollment;
