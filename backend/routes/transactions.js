const express = require('express');
const router = express.Router();
const {
  getTransactions,
  addTransaction,
  deleteTransaction,
} = require('../controllers/transactionController');
const authMiddleware = require('../middleware/authMiddleware');

router
  .route('/')
  .get(authMiddleware, getTransactions)
  .post(authMiddleware, addTransaction);

router.route('/:id').delete(authMiddleware, deleteTransaction);

module.exports = router;
