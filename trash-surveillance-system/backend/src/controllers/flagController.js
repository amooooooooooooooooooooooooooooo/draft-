const Flag = require('../models/Flag');

const flagController = {
  // Create flag
  createFlag: async (req, res) => {
    try {
      const { photoId, reason, notes } = req.body;
      const userId = req.user.id;

      if (!photoId || !reason) {
        return res.status(400).json({ error: 'Photo ID and reason are required' });
      }

      const flag = await Flag.create(photoId, userId, reason, notes);
      res.status(201).json(flag);
    } catch (error) {
      console.error('Create flag error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  // Get all flags
  getAllFlags: async (req, res) => {
    try {
      const { limit = 20, offset = 0 } = req.query;
      const flags = await Flag.getAll(parseInt(limit), parseInt(offset));

      res.json({
        flags,
        limit: parseInt(limit),
        offset: parseInt(offset),
      });
    } catch (error) {
      console.error('Get flags error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  // Get user's flags
  getUserFlags: async (req, res) => {
    try {
      const { limit = 20, offset = 0 } = req.query;
      const userId = req.user.id;

      const flags = await Flag.getByUserId(userId, parseInt(limit), parseInt(offset));
      res.json({
        flags,
        limit: parseInt(limit),
        offset: parseInt(offset),
      });
    } catch (error) {
      console.error('Get user flags error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  // Get flags by date range
  getFlagsByDateRange: async (req, res) => {
    try {
      const { startDate, endDate, limit = 20, offset = 0 } = req.query;

      if (!startDate || !endDate) {
        return res.status(400).json({ error: 'Start date and end date are required' });
      }

      const flags = await Flag.getByDateRange(
        new Date(startDate),
        new Date(endDate),
        parseInt(limit),
        parseInt(offset)
      );

      res.json({
        flags,
        limit: parseInt(limit),
        offset: parseInt(offset),
      });
    } catch (error) {
      console.error('Get flags by date error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  // Get flags for specific photo
  getPhotoFlags: async (req, res) => {
    try {
      const { photoId } = req.params;
      const flags = await Flag.getByPhotoId(photoId);

      res.json(flags);
    } catch (error) {
      console.error('Get photo flags error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  // Update flag
  updateFlag: async (req, res) => {
    try {
      const { id } = req.params;
      const { reason, notes, status } = req.body;

      const flag = await Flag.getById(id);
      if (!flag) {
        return res.status(404).json({ error: 'Flag not found' });
      }

      // Authorization check - only creator or manager can update
      if (req.user.id !== flag.user_id && req.user.role !== 1) {
        return res.status(403).json({ error: 'Access denied' });
      }

      const updatedFlag = await Flag.update(id, reason, notes, status);
      res.json(updatedFlag);
    } catch (error) {
      console.error('Update flag error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  // Delete flag
  deleteFlag: async (req, res) => {
    try {
      const { id } = req.params;

      const flag = await Flag.getById(id);
      if (!flag) {
        return res.status(404).json({ error: 'Flag not found' });
      }

      // Authorization check - only creator can delete
      if (req.user.id !== flag.user_id) {
        return res.status(403).json({ error: 'Access denied' });
      }

      await Flag.delete(id);
      res.json({ message: 'Flag deleted successfully' });
    } catch (error) {
      console.error('Delete flag error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },
};

module.exports = flagController;
