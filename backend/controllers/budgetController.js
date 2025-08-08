const Budget = require('../models/Budget');

// @desc    Get all budget categories for a user
// @route   GET /api/budget
// @access  Private
exports.getBudgets = async (req, res) => {
  try {
    const budgets = await Budget.find({ userId: req.user.id });
    res.json({ success: true, data: budgets });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Add a new budget category
// @route   POST /api/budget
// @access  Private
exports.addBudget = async (req, res) => {
  const { category, limit } = req.body;

  try {
    const newBudget = new Budget({
      userId: req.user.id,
      category,
      limit,
    });

    const budget = await newBudget.save();
    res.status(201).json({ success: true, data: budget });
  } catch (err) {
    console.error(err.message);
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((val) => val.message);
      return res.status(400).json({ success: false, error: messages });
    }
    res.status(500).send('Server Error');
  }
};

// @desc    Update a budget category
// @route   PUT /api/budget/:id
// @access  Private
exports.updateBudget = async (req, res) => {
  const { category, limit, spent } = req.body;

  try {
    let budget = await Budget.findById(req.params.id);

    if (!budget) {
      return res.status(404).json({ success: false, error: 'Budget not found' });
    }

    // Ensure user owns the budget
    if (budget.userId.toString() !== req.user.id) {
      return res.status(401).json({ success: false, error: 'Not authorized' });
    }

    budget.category = category || budget.category;
    budget.limit = limit || budget.limit;
    budget.spent = spent !== undefined ? spent : budget.spent;

    await budget.save();
    res.json({ success: true, data: budget });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Delete a budget category
// @route   DELETE /api/budget/:id
// @access  Private
exports.deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findById(req.params.id);

    if (!budget) {
      return res.status(404).json({ success: false, error: 'Budget not found' });
    }

    // Ensure user owns the budget
    if (budget.userId.toString() !== req.user.id) {
      return res.status(401).json({ success: false, error: 'Not authorized' });
    }

    await budget.deleteOne();
    res.json({ success: true, data: {} });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
