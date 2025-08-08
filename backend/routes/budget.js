const express = require('express');
const router = express.Router();
const { getBudgets, addBudget, updateBudget, deleteBudget } = require('../controllers/budgetController');
const authMiddleware = require('../middleware/authMiddleware');

router.route('/')
  .get(authMiddleware, getBudgets)
  .post(authMiddleware, addBudget);

router.route('/:id')
  .put(authMiddleware, updateBudget)
  .delete(authMiddleware, deleteBudget);

module.exports = router;
