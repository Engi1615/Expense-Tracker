import { useState } from "react";
import { Input } from "./Input";
import { Select } from "./Select";
import { useLocalStorage } from "../hooks/useLocalStorage";

export function ExpneseForm({
  setExpenses,
  setExpense,
  expense,
  editing,
  expenses,
  setEditing,
}) {
  const [errorMsg, setErrorMsg] = useLocalStorage("SingleExpense", {});

  const validationConfig = {
    title: [
      { required: true, message: "Please enter title" },
      { minLength: 5, message: "Title should be at least 5 characters long" },
    ],
    category: [{ required: true, message: "Please select a category" }],
    amount: [
      { required: true, message: "Please enter an amount" },
      { datatype: "Number", message: "Please Enter a valid amount" },
    ],
  };

  const formValidator = (formData) => {
    const errorsData = {};

    Object.entries(formData).forEach(([key, value]) => {
      if (!validationConfig[key]) return;
      validationConfig[key].some((rule) => {
        if (rule.required && !value) {
          errorsData[key] = rule.message;
          return true;
        }

        if (rule.minLength && value.length < 5) {
          errorsData[key] = rule.message;
          return true;
        }
        if (rule.datatype === "Number") {
          const numericValue = Number(value);

          if (isNaN(numericValue)) {
            errorsData[key] = rule.message;
            return true;
          }
        }
      });
    });

    setErrorMsg(errorsData);
    return errorsData;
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
    const validateResult = formValidator(expense);
    if (Object.keys(validateResult).length) return;
    if (editing) {
      setExpenses((prevState) =>
        prevState.map((singleExpense) =>
          singleExpense.id === editing
            ? { ...expense, id: editing }
            : singleExpense,
        ),
      );
      setEditing("");
      setExpense({
        title: "",
        category: "",
        amount: "",
      });

      return;
    }

    setExpenses((prevstate) => [
      ...prevstate,
      { ...expense, amount: Number(expense.amount), id: crypto.randomUUID() },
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
          errorMsg={errorMsg.title}
        />
        <Select
          label="category"
          id="category"
          name="category"
          value={expense.category}
          onChange={handleChange}
          errorMsg={errorMsg.category}
          options={["Grocery", "Clothes", "Bills", "Education", "Medicine"]}
          defaultValue="Select Category"
        />
        <Input
          label="Amount"
          id="amount"
          name="amount"
          value={expense.amount}
          onChange={handleChange}
          errorMsg={errorMsg.amount}
        />
        <button className="add-btn">{!editing ? "Add" : "Save"}</button>
      </form>
    </>
  );
}
