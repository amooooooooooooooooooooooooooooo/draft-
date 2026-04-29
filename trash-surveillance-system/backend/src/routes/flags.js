const express = require('express');
const flagController = require('../controllers/flagController');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, flagController.createFlag);
router.get('/all', authMiddleware, flagController.getAllFlags);
router.get('/my-flags', authMiddleware, flagController.getUserFlags);
router.get('/by-date', authMiddleware, flagController.getFlagsByDateRange);
router.get('/photo/:photoId', authMiddleware, flagController.getPhotoFlags);
router.put('/:id', authMiddleware, flagController.updateFlag);
router.delete('/:id', authMiddleware, flagController.deleteFlag);

module.exports = router;
