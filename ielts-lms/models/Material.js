const pool = require('../config/database');

const Material = {
  async create(courseId, title, description, filePath, fileType, uploadedBy) {
    try {
      const connection = await pool.getConnection();
      const [result] = await connection.execute(
        'INSERT INTO materials (course_id, title, description, file_path, file_type, uploaded_by) VALUES (?, ?, ?, ?, ?, ?)',
        [courseId, title, description, filePath, fileType, uploadedBy]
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
        'SELECT m.*, u.name as uploader_name FROM materials m LEFT JOIN users u ON m.uploaded_by = u.id WHERE m.course_id = ? ORDER BY m.created_at DESC',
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
        'SELECT * FROM materials WHERE id = ?',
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
      await connection.execute('DELETE FROM materials WHERE id = ?', [id]);
      connection.release();
      return true;
    } catch (error) {
      throw error;
    }
  }
};

module.exports = Material;
