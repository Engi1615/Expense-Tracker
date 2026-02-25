import { ExpenseTable } from "./Components/ExpenseTable";
import { ExpneseForm } from "./Components/ExpneseForm";
import { useState } from "react";
import ExpenseData from "./ExpenseData";
import "./App.css";

function App() {
  const [expense, setExpenses] = useState(ExpenseData);

  return (
    <>
      <main>
        <h1>Track Your Expense</h1>
        <div className="expense-tracker">
          <ExpneseForm setExpenses={setExpenses} />
          <ExpenseTable Expense={expense} setExpenses={setExpenses} />
        </div>
      </main>
    </>
  );
}

export default App;
