import { useState } from "react";

export function ExpneseForm({ setExpenses }) {
  const [expense, setExpense] = useState({
    title: "",
    category: "",
    amount: "",
  });
  const handleChange = (event) => {
    setExpense((prevstate) => ({
      ...prevstate,
      [event.target.id]: event.target.value,
    }));
  };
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
            onChange={handleChange}
          />
        </div>
        <div className="input-container">
          <label htmlFor="category">Category</label>
          <select
            className="Dropdown-Category"
            name="category"
            value={expense.category}
            onChange={handleChange}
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
            onChange={handleChange}
          />
        </div>
        <button className="add-btn">Add</button>
      </form>
    </>
  );
}
