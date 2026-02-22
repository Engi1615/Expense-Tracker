import { ExpenseTable } from "./Components/ExpenseTable";
import { ExpneseForm } from "./Components/ExpneseForm";
import { useState } from "react";
import ExpenseData from "./ExpenseData";
import "./App.css";

function App() {
  const [expense, setExpense] = useState(ExpenseData);

  return (
    <>
      <main>
        <h1>Track Your Expense</h1>
        <div className="expense-tracker">
          <ExpneseForm setExpense={setExpense} />
          <ExpenseTable Expense={expense} />
        </div>
      </main>
    </>
  );
}

export default App;
