const Photo = require('../models/Photo');
const path = require('path');
const fs = require('fs');

const photoController = {
  // Upload photo
  uploadPhoto: async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
      }

      const { photoDate } = req.body;
      if (!photoDate) {
        return res.status(400).json({ error: 'Photo date is required' });
      }

      const baseUrl = process.env.BASE_URL || `http://localhost:${process.env.PORT || 5000}`;
      const imageUrl = `${baseUrl}/uploads/${req.file.filename}`;
      const photo = await Photo.create(imageUrl, new Date(photoDate), req.file.filename);

      res.status(201).json(photo);
    } catch (error) {
      console.error('Upload error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  // Get all photos with pagination
  getAllPhotos: async (req, res) => {
    try {
      const { limit = 20, offset = 0 } = req.query;
      const photos = await Photo.getAll(parseInt(limit), parseInt(offset));
      const total = await Photo.getTotalCount();

      res.json({
        photos,
        total,
        limit: parseInt(limit),
        offset: parseInt(offset),
      });
    } catch (error) {
      console.error('Get photos error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  // Get photos by date range
  getPhotosByDateRange: async (req, res) => {
    try {
      const { startDate, endDate, limit = 20, offset = 0 } = req.query;

      if (!startDate || !endDate) {
        return res.status(400).json({ error: 'Start date and end date are required' });
      }

      const photos = await Photo.getByDate(
        new Date(startDate),
        new Date(endDate),
        parseInt(limit),
        parseInt(offset)
      );
      const total = await Photo.getCountByDate(new Date(startDate), new Date(endDate));

      res.json({
        photos,
        total,
        limit: parseInt(limit),
        offset: parseInt(offset),
      });
    } catch (error) {
      console.error('Get photos by date error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  // Get single photo
  getPhotoById: async (req, res) => {
    try {
      const { id } = req.params;
      const photo = await Photo.getById(id);

      if (!photo) {
        return res.status(404).json({ error: 'Photo not found' });
      }

      res.json(photo);
    } catch (error) {
      console.error('Get photo error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  // Delete photo
  deletePhoto: async (req, res) => {
    try {
      const { id } = req.params;
      const photo = await Photo.getById(id);

      if (!photo) {
        return res.status(404).json({ error: 'Photo not found' });
      }

      // Delete file from filesystem
      const filePath = path.join(__dirname, '../../uploads', path.basename(photo.image_url));
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }

      // Delete from database
      await Photo.delete(id);
      res.json({ message: 'Photo deleted successfully' });
    } catch (error) {
      console.error('Delete photo error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  },
};

module.exports = photoController;
