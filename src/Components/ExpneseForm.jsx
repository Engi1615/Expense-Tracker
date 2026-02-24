import { useState } from "react";

export function ExpneseForm({ setExpenses }) {
  const [errorMsg, setErrorMsg] = useState({});
  const [expense, setExpense] = useState({
    title: "",
    category: "",
    amount: "",
  });
  const formValidator = (expense) => {
    const errorMsg = {};
    if (!expense.title) {
      errorMsg.titleErrorMsg = "Title is Requires";
    }
    if (!expense.category) {
      errorMsg.catrgoryErrorMsg = "Category Required";
    }
    if (!expense.amount) {
      errorMsg.amountErrorMsg = "Amount Required";
    }
    return errorMsg;
  };

  const handleChange = (event) => {
    setExpense((prevstate) => ({
      ...prevstate,
      [event.target.id]: event.target.value,
    }));
  };
  const handleForm = (event) => {
    event.preventDefault();
    const errorMsg = formValidator(expense);

    setErrorMsg(errorMsg);

    if (Object.keys(errorMsg).length > 0) {
      setErrorMsg(errorMsg);
      return;
    }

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
          <p className="error-Msg">{errorMsg.titleErrorMsg}</p>
        </div>
        <div className="input-container">
          <label htmlFor="category">Category</label>
          <select
            className="Dropdown-Category"
            id="category"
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
          <p className="error-Msg">{errorMsg.catrgoryErrorMsg}</p>
        </div>
        <div className="input-container">
          <label htmlFor="amount">Amount</label>
          <input
            id="amount"
            name="amount"
            value={expense.amount}
            onChange={handleChange}
          />
          <p className="error-Msg">{errorMsg.amountErrorMsg}</p>
        </div>
        <button className="add-btn">Add</button>
      </form>
    </>
  );
}
