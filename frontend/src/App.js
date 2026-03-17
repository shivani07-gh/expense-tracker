import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import { useState } from "react";

function App() {

  const [refresh, setRefresh] = useState(false);

  const refreshList = () => {
    setRefresh(!refresh);
  };

  return (
    <div style={{ textAlign: "center" }}>

      <h1>Expense Tracker</h1>

      <ExpenseForm refresh={refreshList} />

      <ExpenseList refresh={refresh} />

    </div>
  );
}

export default App;