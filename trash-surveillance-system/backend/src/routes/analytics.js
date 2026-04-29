const express = require('express');
const analyticsController = require('../controllers/analyticsController');
const { authMiddleware, isManager } = require('../middleware/auth');

const router = express.Router();

router.get('/summary', authMiddleware, isManager, analyticsController.getSummary);
router.get('/daily-stats', authMiddleware, isManager, analyticsController.getDailyStats);
router.get('/trend', authMiddleware, isManager, analyticsController.getTrendData);
router.get('/history', authMiddleware, isManager, analyticsController.getHistoricalRecords);
router.get('/export', authMiddleware, isManager, analyticsController.exportReport);

module.exports = router;
