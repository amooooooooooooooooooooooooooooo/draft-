const express = require('express');
const photoController = require('../controllers/photoController');
const { authMiddleware } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

const router = express.Router();

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './uploads');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type'));
    }
  },
});

router.post('/upload', authMiddleware, upload.single('image'), photoController.uploadPhoto);
router.get('/all', authMiddleware, photoController.getAllPhotos);
router.get('/by-date', authMiddleware, photoController.getPhotosByDateRange);
router.get('/:id', authMiddleware, photoController.getPhotoById);
router.delete('/:id', authMiddleware, photoController.deletePhoto);

module.exports = router;
