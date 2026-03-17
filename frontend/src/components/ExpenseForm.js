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
    <form onSubmit={handleSubmit}>

      <h2>Add / Edit Expense</h2>

      <input
        type="number"
        placeholder="Amount"
        onChange={(e) => setAmount(e.target.value)}
      />

      <br /><br />

      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="">Select Category</option>
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Shopping">Shopping</option>
        <option value="Bills">Bills</option>
        <option value="Other">Other</option>
      </select>

      <br /><br />

      <input
        type="text"
        placeholder="Description"
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <button type="submit">Save</button>

    </form>
  );
}

export default ExpenseForm;