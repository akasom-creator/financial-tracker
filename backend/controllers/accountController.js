const Account = require('../models/Account');

// @desc    Get all accounts for a user
// @route   GET /api/accounts
// @access  Private
exports.getAccounts = async (req, res) => {
  try {
    const accounts = await Account.find({ userId: req.user.id });
    res.json({ success: true, data: accounts });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Add a new account
// @route   POST /api/accounts
// @access  Private
exports.addAccount = async (req, res) => {
  const { name, type, balance, bank } = req.body;

  try {
    const newAccount = new Account({
      userId: req.user.id,
      name,
      type,
      balance,
      bank,
    });

    const account = await newAccount.save();
    res.status(201).json({ success: true, data: account });
  } catch (err) {
    console.error(err.message);
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((val) => val.message);
      return res.status(400).json({ success: false, error: messages });
    }
    res.status(500).send('Server Error');
  }
};

// @desc    Update an account
// @route   PUT /api/accounts/:id
// @access  Private
exports.updateAccount = async (req, res) => {
  const { name, type, balance, bank } = req.body;

  try {
    let account = await Account.findById(req.params.id);

    if (!account) {
      return res.status(404).json({ success: false, error: 'Account not found' });
    }

    // Ensure user owns the account
    if (account.userId.toString() !== req.user.id) {
      return res.status(401).json({ success: false, error: 'Not authorized' });
    }

    account.name = name || account.name;
    account.type = type || account.type;
    account.balance = balance !== undefined ? balance : account.balance;
    account.bank = bank || account.bank;

    await account.save();
    res.json({ success: true, data: account });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Delete an account
// @route   DELETE /api/accounts/:id
// @access  Private
exports.deleteAccount = async (req, res) => {
  try {
    const account = await Account.findById(req.params.id);

    if (!account) {
      return res.status(404).json({ success: false, error: 'Account not found' });
    }

    // Ensure user owns the account
    if (account.userId.toString() !== req.user.id) {
      return res.status(401).json({ success: false, error: 'Not authorized' });
    }

    await account.deleteOne();
    res.json({ success: true, data: {} });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
