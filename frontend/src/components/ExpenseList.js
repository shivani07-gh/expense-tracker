import { useEffect, useState } from "react";
import axios from "axios";

function ExpenseList({ refresh }) {

  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
  fetchExpenses();
}, [refresh]);

  const fetchExpenses = async () => {
    const res = await axios.get("http://localhost:5000/api/expenses");
    setExpenses(res.data);
  };

  const deleteExpense = async (id) => {
    await axios.delete(`http://localhost:5000/api/expenses/${id}`);
    fetchExpenses();
  };

  const totalExpense = expenses.reduce(
    (sum, exp) => sum + Number(exp.amount),
    0
  );
  const foodExpense = expenses
  .filter((exp) => exp.category === "Food")
  .reduce((sum, exp) => sum + Number(exp.amount), 0);

  const travelExpense = expenses
  .filter((exp) => exp.category === "Travel")
  .reduce((sum, exp) => sum + Number(exp.amount), 0);

  return (
    <div>

      <h2>Expense List</h2>
      <h3>Total Expense: ₹ {totalExpense}</h3>
      <div style={{display:"flex", justifyContent:"center", gap:"20px"}}>

<div style={{border:"1px solid black", padding:"10px"}}>
<h3>Total Expense</h3>
<p>₹ {totalExpense}</p>
</div>

<div style={{border:"1px solid black", padding:"10px"}}>
<h3>Food Expense</h3>
<p>₹ {foodExpense}</p>
</div>

<div style={{border:"1px solid black", padding:"10px"}}>
<h3>Travel Expense</h3>
<p>₹ {travelExpense}</p>
</div>

</div>

<br/>

      <table border="1" style={{ margin: "auto" }}>

        <thead>
          <tr>
            <th>Amount</th>
            <th>Category</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {expenses.map((exp) => (

            <tr key={exp._id}>
              <td>{exp.amount}</td>
              <td>{exp.category}</td>
              <td>{exp.description}</td>

              <td>
                <button onClick={() => deleteExpense(exp._id)}>
                  Delete
                </button>
                <button>Edit</button>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default ExpenseList;