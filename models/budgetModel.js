const mongoose = require("mongoose");

const budgetSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  categories: [
    {
      category: String,
      items: [
        {
          title: String,
          cost: Number
        }
      ]
    }
  ]
});

module.exports = mongoose.model("Budget", budgetSchema);
