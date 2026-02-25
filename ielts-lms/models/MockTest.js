const pool = require('../config/database');

const MockTest = {
  async create(courseId, title, description, durationMinutes, totalMarks, createdBy) {
    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(
        'INSERT INTO mock_tests (course_id, title, description, duration_minutes, total_marks, created_by) VALUES (?, ?, ?, ?, ?, ?)',
        [courseId, title, description, durationMinutes, totalMarks, createdBy]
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
        'SELECT * FROM mock_tests WHERE course_id = ?',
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
        'SELECT * FROM mock_tests WHERE id = ?',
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
      await connection.execute('DELETE FROM mock_tests WHERE id = ?', [id]);
      connection.release();
      return true;
    } catch (error) {
      throw error;
    }
  }
};

const MockTestAttempt = {
  async create(mockTestId, studentId) {
    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(
        'INSERT INTO mock_test_attempts (mock_test_id, student_id) VALUES (?, ?)',
        [mockTestId, studentId]
      );
      connection.release();
      return result;
    } catch (error) {
      throw error;
    }
  },

  async submitAttempt(attemptId, score) {
    try {
      const connection = await pool.getConnection();
      await connection.execute(
        'UPDATE mock_test_attempts SET score = ?, status = ? WHERE id = ?',
        [score, 'completed', attemptId]
      );
      connection.release();
      return true;
    } catch (error) {
      throw error;
    }
  },

  async findByStudent(studentId) {
    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(
        'SELECT a.*, m.title, m.total_marks FROM mock_test_attempts a JOIN mock_tests m ON a.mock_test_id = m.id WHERE a.student_id = ?',
        [studentId]
      );
      connection.release();
      return rows;
    } catch (error) {
      throw error;
    }
  }
};

module.exports = { MockTest, MockTestAttempt };
