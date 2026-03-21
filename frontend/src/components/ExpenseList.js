import axios from "axios";

function ExpenseList({ expenses, refresh, setSelectedExpense }) {

  return (
    <div className="list-container">

      <h2>📊 Expense List</h2>

      <h3 className="total">
        Total: ₹ {expenses.reduce((acc, e) => acc + e.amount, 0)}
      </h3>

      {expenses.map((e) => (
        <div className="expense-card" key={e._id}>

          <div className="left">
            <h4>₹ {e.amount}</h4>
            <p>{e.category}</p>
            <small>{e.description}</small>
          </div>

          <div className="right">
            <button
              className="edit-btn"
              onClick={() => setSelectedExpense(e)}
            >
              ✏️
            </button>

            <button
              className="delete-btn"
              onClick={async () => {
                await axios.delete(
                  `http://localhost:5000/api/expenses/${e._id}`
                );
                refresh();
              }}
            >
              🗑️
            </button>
          </div>

        </div>
      ))}

    </div>
  );
}

export default ExpenseList;