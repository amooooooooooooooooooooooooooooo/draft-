const pool = require('../config/database');

// 标记模型
const Flag = {
  create: async (photoId, userId, reason, notes = null) => {
    const result = await pool.query(
      'INSERT INTO flags (photo_id, user_id, reason, notes) VALUES (?, ?, ?, ?)',
      [photoId, userId, reason, notes]
    );
    const created = await pool.query('SELECT * FROM flags WHERE id = ?', [result.lastID]);
    return created.rows[0];
  },

  getAll: async (limit = 20, offset = 0) => {
    const result = await pool.query(
      'SELECT flags.*, photos.image_url, users.username FROM flags JOIN photos ON flags.photo_id = photos.id JOIN users ON flags.user_id = users.id ORDER BY flags.created_at DESC LIMIT ? OFFSET ?',
      [limit, offset]
    );
    return result.rows;
  },

  getByPhotoId: async (photoId) => {
    const result = await pool.query('SELECT * FROM flags WHERE photo_id = ?', [photoId]);
    return result.rows;
  },

  getByUserId: async (userId, limit = 20, offset = 0) => {
    const result = await pool.query(
      'SELECT flags.*, photos.image_url FROM flags JOIN photos ON flags.photo_id = photos.id WHERE flags.user_id = ? ORDER BY flags.created_at DESC LIMIT ? OFFSET ?',
      [userId, limit, offset]
    );
    return result.rows;
  },

  getByDateRange: async (startDate, endDate, limit = 20, offset = 0) => {
    const result = await pool.query(
      'SELECT flags.*, photos.image_url, users.username FROM flags JOIN photos ON flags.photo_id = photos.id JOIN users ON flags.user_id = users.id WHERE photos.photo_date >= ? AND photos.photo_date < ? ORDER BY flags.created_at DESC LIMIT ? OFFSET ?',
      [startDate, endDate, limit, offset]
    );
    return result.rows;
  },

  getById: async (id) => {
    const result = await pool.query('SELECT * FROM flags WHERE id = ?', [id]);
    return result.rows[0];
  },

  update: async (id, reason, notes, status) => {
    await pool.query('UPDATE flags SET reason = ?, notes = ?, status = ? WHERE id = ?', [reason, notes, status, id]);
    const updated = await pool.query('SELECT * FROM flags WHERE id = ?', [id]);
    return updated.rows[0];
  },

  delete: async (id) => {
    await pool.query('DELETE FROM flags WHERE id = ?', [id]);
  },

  getCountByDateRange: async (startDate, endDate) => {
    const result = await pool.query(
      'SELECT COUNT(*) as count FROM flags WHERE flag_date >= ? AND flag_date < ?',
      [startDate, endDate]
    );
    return parseInt(result.rows[0].count, 10);
  },

  getDailyStats: async (days = 30) => {
    const result = await pool.query(`
      SELECT
        DATE(photos.photo_date) as date,
        COUNT(photos.id) as total_photos,
        COUNT(flags.id) as total_flags,
        ROUND(
          CASE WHEN COUNT(photos.id) = 0 THEN 0
            ELSE CAST(COUNT(flags.id) AS FLOAT) * 100.0 / COUNT(photos.id)
          END,
          2
        ) as flag_rate
      FROM photos
      LEFT JOIN flags ON photos.id = flags.photo_id
      WHERE photos.photo_date >= datetime('now', '-${days} days')
      GROUP BY DATE(photos.photo_date)
      ORDER BY date DESC
    `);
    return result.rows;
  },
};

module.exports = Flag;
