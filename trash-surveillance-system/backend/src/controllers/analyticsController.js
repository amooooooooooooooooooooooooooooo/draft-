const Flag = require('../models/Flag');
const Photo = require('../models/Photo');
const pool = require('../config/database');

const analyticsController = {
  // Get summary statistics
  getSummary: async (req, res) => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      const todayPhotosCount = await Photo.getCountByDate(today, tomorrow);
      // Count flags based on photo_date, not flag_date
      const flagResult = await pool.query(
        'SELECT COUNT(*) as count FROM flags JOIN photos ON flags.photo_id = photos.id WHERE photos.photo_date >= ? AND photos.photo_date < ?',
        [today, tomorrow]
      );
      const todayFlagsCount = parseInt(flagResult.rows[0].count, 10);
      const todayFlagRate = todayPhotosCount > 0 
        ? ((todayFlagsCount / todayPhotosCount) * 100).toFixed(2)
        : 0;

      res.json({
        today: {
          photosCount: todayPhotosCount,
          flagsCount: todayFlagsCount,
          flagRate: parseFloat(todayFlagRate),
        },
      });
    } catch (error) {
      console.error('Get summary error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  // Get daily statistics
  getDailyStats: async (req, res) => {
    try {
      const { days = 30 } = req.query;
      const stats = await Flag.getDailyStats(parseInt(days));

      res.json({
        stats,
        days: parseInt(days),
      });
    } catch (error) {
      console.error('Get daily stats error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  // Get trend data for charts
  getTrendData: async (req, res) => {
    try {
      const { days = 30 } = req.query;
      const stats = await Flag.getDailyStats(parseInt(days));

      // Format data for chart
      const chartData = {
        labels: stats.map(s => s.date),
        photos: stats.map(s => parseInt(s.total_photos) || 0),
        flags: stats.map(s => parseInt(s.total_flags) || 0),
        flagRate: stats.map(s => parseFloat(s.flag_rate) || 0),
      };

      res.json(chartData);
    } catch (error) {
      console.error('Get trend data error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  // Get historical records (flagged photos)
  getHistoricalRecords: async (req, res) => {
    try {
      const { startDate, endDate, limit = 50, offset = 0 } = req.query;

      let flags;
      if (startDate && endDate) {
        flags = await Flag.getByDateRange(
          new Date(startDate),
          new Date(endDate),
          parseInt(limit),
          parseInt(offset)
        );
      } else {
        flags = await Flag.getAll(parseInt(limit), parseInt(offset));
      }

      res.json({
        records: flags,
        limit: parseInt(limit),
        offset: parseInt(offset),
      });
    } catch (error) {
      console.error('Get historical records error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  // Export report (CSV format)
  exportReport: async (req, res) => {
    try {
      const { startDate, endDate } = req.query;

      let stats;
      if (startDate && endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        end.setDate(end.getDate() + 1);
        
        const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
        stats = await Flag.getDailyStats(days);
        stats = stats.filter(s => {
          const date = new Date(s.date);
          return date >= start && date < end;
        });
      } else {
        stats = await Flag.getDailyStats(30);
      }

      // Generate CSV
      let csv = 'Date,Total Photos,Total Flags,Flag Rate (%)\n';
      stats.forEach(stat => {
        csv += `${stat.date},${stat.total_photos},${stat.total_flags},${stat.flag_rate}\n`;
      });

      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="trash-report.csv"');
      res.send(csv);
    } catch (error) {
      console.error('Export report error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },
};

module.exports = analyticsController;
