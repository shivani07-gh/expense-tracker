import { useEffect, useState } from "react";
import axios from "axios";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [selectedExpense, setSelectedExpense] = useState(null);

  // 🔥 fetch function
  const fetchExpenses = async () => {
    const res = await axios.get("http://localhost:5000/api/expenses");
    setExpenses(res.data);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <div className="app">
      <div className="card">
        <h1>💸 Expense Tracker</h1>

        {/* 🔥 IMPORTANT LINE */}
        <ExpenseForm
          refresh={fetchExpenses}
          selectedExpense={selectedExpense}
        />

        <ExpenseList
          expenses={expenses}
          refresh={fetchExpenses}
          setSelectedExpense={setSelectedExpense}
        />
      </div>
    </div>
  );
}

export default App;