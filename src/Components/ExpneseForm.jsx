import { useState } from "react";

export function ExpneseForm({ setExpense }) {
  const [title, setTitle] = useState();
  const [category, setCategory] = useState();
  const [amount, setAmount] = useState();
  const handleForm = (event) => {
    event.preventDefault();
    const expense = {
      title,
      category,
      amount,
      id: crypto.randomUUID(),
    };

    setExpense((previousState) => [...previousState, expense]);
    // const userData = getFormData(event);
    // setExpense((prevState) => {
    //   const updatedUserData = {
    //     ...userData,
    //     id: crypto.randomUUID(),
    //   };
    //   return [...prevState, updatedUserData];
    // });
    event.target.reset();
  };

  // const getFormData = (event) => {
  //   const formData = new FormData(event.target).entries();
  //   const userData = {};
  //   for (const [key, value] of formData) {
  //     userData[key] = value;
  //   }
  //   return userData;
  // };
  return (
    <>
      <form className="expense-form" onSubmit={handleForm}>
        <div className="input-container">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </div>
        <div className="input-container">
          <label htmlFor="category">Category</label>
          <select
            className="Dropdown-Category"
            name="category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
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
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </div>
        <button className="add-btn">Add</button>
      </form>
    </>
  );
}
