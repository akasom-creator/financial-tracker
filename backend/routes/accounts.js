const express = require('express');
const router = express.Router();
const { getAccounts, addAccount, updateAccount, deleteAccount } = require('../controllers/accountController');
const authMiddleware = require('../middleware/authMiddleware');

router.route('/')
  .get(authMiddleware, getAccounts)
  .post(authMiddleware, addAccount);

router.route('/:id')
  .put(authMiddleware, updateAccount)
  .delete(authMiddleware, deleteAccount);

module.exports = router;
