const Budget = require("../models/budgetModel");


// 🔥 GET USER BUDGET
exports.getUserBudget = async (req, res) => {
  try {
    const budget = await Budget.findOne({ user: req.user.id });

    res.json(budget);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



// 🔥 SAVE / UPDATE BUDGET
exports.saveBudget = async (req, res) => {
  try {
    let budget = await Budget.findOne({ user: req.user.id });

    if (budget) {
      budget.categories = req.body.categories;
      await budget.save();
    } else {
      budget = await Budget.create({
        user: req.user.id,
        categories: req.body.categories
      });
    }

    res.json(budget);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
