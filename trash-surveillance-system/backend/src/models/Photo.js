const pool = require('../config/database');

// 照片模型
const Photo = {
  create: async (imageUrl, photoDate, fileName, locationId = null) => {
    const result = await pool.query(
      'INSERT INTO photos (image_url, photo_date, file_name, location_id) VALUES (?, ?, ?, ?)',
      [imageUrl, photoDate, fileName, locationId]
    );
    const created = await pool.query('SELECT * FROM photos WHERE id = ?', [result.lastID]);
    return created.rows[0];
  },

  getAll: async (limit = 20, offset = 0) => {
    const result = await pool.query(
      'SELECT * FROM photos ORDER BY photo_date DESC LIMIT ? OFFSET ?',
      [limit, offset]
    );
    return result.rows;
  },

  getByDate: async (startDate, endDate, limit = 20, offset = 0) => {
    const result = await pool.query(
      'SELECT * FROM photos WHERE photo_date >= ? AND photo_date < ? ORDER BY photo_date DESC LIMIT ? OFFSET ?',
      [startDate, endDate, limit, offset]
    );
    return result.rows;
  },

  getById: async (id) => {
    const result = await pool.query('SELECT * FROM photos WHERE id = ?', [id]);
    return result.rows[0];
  },

  getTotalCount: async () => {
    const result = await pool.query('SELECT COUNT(*) as count FROM photos');
    return parseInt(result.rows[0].count, 10);
  },

  getCountByDate: async (startDate, endDate) => {
    const result = await pool.query(
      'SELECT COUNT(*) as count FROM photos WHERE photo_date >= ? AND photo_date < ?',
      [startDate, endDate]
    );
    return parseInt(result.rows[0].count, 10);
  },

  delete: async (id) => {
    await pool.query('DELETE FROM photos WHERE id = ?', [id]);
  },
};

module.exports = Photo;
