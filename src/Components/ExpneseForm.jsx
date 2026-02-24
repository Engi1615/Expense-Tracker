import { useState } from "react";
import { Input } from "./Input";
import { Select } from "./Select";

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
      errorMsg.categoryErrorMsg = "Category Required";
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
    setErrorMsg({});
  };
  const handleForm = (event) => {
    event.preventDefault();
    const errorMsg = formValidator(expense);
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
        <Input
          label="Title"
          id="title"
          name="title"
          value={expense.title}
          onChange={handleChange}
          errorMsg={errorMsg.titleErrorMsg}
        />
        <Select
          label="category"
          id="category"
          name="category"
          value={expense.category}
          onChange={handleChange}
          errorMsg={errorMsg.categoryErrorMsg}
          options={["grocery", "clothes", "bills", "education", "medicine"]}
          defaultValue="Select Category"
        />
        <Input
          label="Amount"
          id="amount"
          name="amount"
          value={expense.amount}
          onChange={handleChange}
          errorMsg={errorMsg.amountErrorMsg}
        />
        <button className="add-btn">Add</button>
      </form>
    </>
  );
}
