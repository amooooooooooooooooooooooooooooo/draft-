const pool = require('../config/database');

// 用户模型
const User = {
  create: async (username, password, email, role = 0) => {
    const result = await pool.query(
      'INSERT INTO users (username, password, email, role) VALUES (?, ?, ?, ?)',
      [username, password, email, role]
    );
    const created = await pool.query('SELECT id, username, email, role FROM users WHERE id = ?', [result.lastID]);
    return created.rows[0];
  },

  findByUsername: async (username) => {
    const result = await pool.query('SELECT * FROM users WHERE username = ?', [username]);
    return result.rows[0];
  },

  findById: async (id) => {
    const result = await pool.query('SELECT id, username, email, role FROM users WHERE id = ?', [id]);
    return result.rows[0];
  },

  getAllUsers: async () => {
    const result = await pool.query('SELECT id, username, email, role FROM users');
    return result.rows;
  },
};

module.exports = User;
