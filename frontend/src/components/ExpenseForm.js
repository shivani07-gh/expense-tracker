import { useState } from "react";
import axios from "axios";

function ExpenseForm({ selectedExpense, refresh }) {

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (selectedExpense) {

      await axios.put(
        `http://localhost:5000/api/expenses/${selectedExpense._id}`,
        { amount, category, description }
      );

    } else {

      await axios.post("http://localhost:5000/api/expenses", {
        amount,
        category,
        description,
        date: new Date()
      });

    }

    refresh();
  };

  return (
  <form onSubmit={handleSubmit} className="form">

    <h2 className="form-title">
      {selectedExpense ? "✏️ Edit Expense" : "➕ Add Expense"}
    </h2>

    <input
      type="number"
      placeholder="💰 Enter Amount"
      value={amount}
      onChange={(e) => setAmount(e.target.value)}
      className="input"
    />

    <select
      value={category}
      onChange={(e) => setCategory(e.target.value)}
      className="input"
    >
      <option value="">📂 Select Category</option>
      <option value="Food">🍔 Food</option>
      <option value="Travel">✈️ Travel</option>
      <option value="Shopping">🛍 Shopping</option>
      <option value="Bills">💡 Bills</option>
      <option value="Other">📦 Other</option>
    </select>

    <input
      type="text"
      placeholder="📝 Description"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
      className="input"
    />

    <button type="submit" className="btn">
      {selectedExpense ? "Update Expense" : "Add Expense"}
    </button>

  </form>
);
}

export default ExpenseForm;