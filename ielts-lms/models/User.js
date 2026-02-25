const pool = require('../config/database');
const bcrypt = require('bcrypt');

const User = {
  async create(name, email, password, role = 'student') {
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const connection = await pool.getConnection();
      
      const [result] = await connection.execute(
        'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
        [name, email, hashedPassword, role]
      );
      
      connection.release();
      return result;
    } catch (error) {
      throw error;
    }
  },

  async findByEmail(email) {
    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(
        'SELECT * FROM users WHERE email = ?',
        [email]
      );
      connection.release();
      return rows[0];
    } catch (error) {
      throw error;
    }
  },

  async findById(id) {
    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(
        'SELECT id, name, email, role, profile_picture, bio, created_at FROM users WHERE id = ?',
        [id]
      );
      connection.release();
      return rows[0];
    } catch (error) {
      throw error;
    }
  },

  async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  },

  async update(id, data) {
    try {
      const connection = await pool.getConnection();
      let query = 'UPDATE users SET ';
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

  async getAllStudents() {
    try {
      const connection = await pool.getConnection();
      const [rows] = await connection.execute(
        'SELECT id, name, email, created_at FROM users WHERE role = ?',
        ['student']
      );
      connection.release();
      return rows;
    } catch (error) {
      throw error;
    }
  }
};

module.exports = User;
