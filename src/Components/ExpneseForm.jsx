import { useState } from "react";

export function ExpneseForm({ setExpenses }) {
  const [expense, setExpense] = useState({
    title: "",
    category: "",
    amount: "",
  });
  const handleForm = (event) => {
    event.preventDefault();
    setExpenses((prevstate) => [
      ...prevstate,
      { ...expense, id: crypto.randomUUID() },
    ]);
    setExpense({
      title: "",
      category: "",
      amount: "",
    });
  };
  return (
    <>
      <form className="expense-form" onSubmit={handleForm}>
        <div className="input-container">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            value={expense.title}
            onChange={(event) =>
              setExpense((prevstate) => ({
                ...prevstate,
                title: event.target.value,
              }))
            }
          />
        </div>
        <div className="input-container">
          <label htmlFor="category">Category</label>
          <select
            className="Dropdown-Category"
            name="category"
            value={expense.category}
            onChange={(event) =>
              setExpense((prevstate) => ({
                ...prevstate,
                category: event.target.value,
              }))
            }
          >
            <option value="" hidden>
              All
            </option>
            <option value="grocery">Grocery</option>
            <option value="clothes">Clothes</option>
            <option value="bills">Bills</option>
            <option value="education">Education</option>
            <option value="medicine">Medicine</option>
          </select>
        </div>
        <div className="input-container">
          <label htmlFor="amount">Amount</label>
          <input
            id="amount"
            name="amount"
            value={expense.amount}
            onChange={(event) =>
              setExpense((prevstate) => ({
                ...prevstate,
                amount: event.target.value,
              }))
            }
          />
        </div>
        <button className="add-btn">Add</button>
      </form>
    </>
  );
}
