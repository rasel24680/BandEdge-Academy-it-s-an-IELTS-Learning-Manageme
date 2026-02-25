const pool = require('../config/database');

const Course = {
  async create(title, description, module, instructorId, price, durationWeeks, level) {
    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(
        'INSERT INTO courses (title, description, module, instructor_id, price, duration_weeks, level) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [title, description, module, instructorId, price, durationWeeks, level]
      );
      connection.release();
      return result;
    } catch (error) {
      throw error;
    }
  },

  async findAll() {
    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(
        'SELECT c.*, u.name as instructor_name FROM courses c LEFT JOIN users u ON c.instructor_id = u.id'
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
        'SELECT c.*, u.name as instructor_name FROM courses c LEFT JOIN users u ON c.instructor_id = u.id WHERE c.id = ?',
        [id]
      );
      connection.release();
      return rows[0];
    } catch (error) {
      throw error;
    }
  },

  async update(id, data) {
    try {
      const connection = await pool.getConnection();
      let query = 'UPDATE courses SET ';
      const values = [];
      const fields = [];

      for (const [key, value] of Object.entries(data)) {
        fields.push(`${key} = ?`);
        values.push(value);
      }

      query += fields.join(', ') + ' WHERE id = ?';
      values.push(id);

      await connection.execute(query, values);
      connection.release();
      return true;
    } catch (error) {
      throw error;
    }
  },

  async delete(id) {
    try {
      const connection = await pool.getConnection();
      await connection.execute('DELETE FROM courses WHERE id = ?', [id]);
      connection.release();
      return true;
    } catch (error) {
      throw error;
    }
  },

  async findByModule(module) {
    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(
        'SELECT c.*, u.name as instructor_name FROM courses c LEFT JOIN users u ON c.instructor_id = u.id WHERE c.module = ?',
        [module]
      );
      connection.release();
      return rows;
    } catch (error) {
      throw error;
    }
  }
};

module.exports = Course;
