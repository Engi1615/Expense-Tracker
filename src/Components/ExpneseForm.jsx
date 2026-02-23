import { useRef } from "react";

export function ExpneseForm({ setExpenses }) {
  const title = useRef("");
  const category = useRef("");
  const amount = useRef("");

  const handleForm = (event) => {
    event.preventDefault();
    const expense = {
      [title.current.id]: title.current.value,
      [category.current.id]: category.current.value,
      [amount.current.id]: amount.current.value,
    };
    setExpenses((prevstate) => [
      ...prevstate,
      { ...expense, id: crypto.randomUUID() },
    ]);
  };

  return (
    <>
      <form className="expense-form" onSubmit={handleForm}>
        <div className="input-container">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            ref={title}
            value={title.current.value}
          />
        </div>
        <div className="input-container">
          <label htmlFor="category">Category</label>
          <select
            className="Dropdown-Category"
            id="category"
            name="category"
            ref={category}
            value={category.current.value}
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
            ref={amount}
            value={amount.current.value}
          />
        </div>
        <button className="add-btn">Add</button>
      </form>
    </>
  );
}
