import { ExpenseTable } from "./Components/ExpenseTable";
import { ExpneseForm } from "./Components/ExpneseForm";
import { useState } from "react";
import "./App.css";
import { useLocalStorage } from "./hooks/useLocalStorage";

function App() {
  const [expenses, setExpenses] = useLocalStorage("expenses", []);
  const [editing, setEditing] = useState("");
  const [expense, setExpense] = useState({
    title: "",
    category: "",
    amount: "",
  });

  return (
    <>
      <main>
        <h1>Track Your Expense</h1>

        <div className="expense-tracker">
          <ExpneseForm
            expenses={expenses}
            setExpenses={setExpenses}
            expense={expense}
            setExpense={setExpense}
            editing={editing}
            setEditing={setEditing}
          />
          <ExpenseTable
            Expenses={expenses}
            setExpenses={setExpenses}
            setExpense={setExpense}
            setEditing={setEditing}
          />
        </div>
      </main>
    </>
  );
}

export default App;
