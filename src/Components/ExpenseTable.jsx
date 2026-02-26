import { useState } from "react";
import { ContexMenu } from "./ContexMenu";
import { useLocalStorage } from "../hooks/useLocalStorage";

export function ExpenseTable({
  Expenses,
  setExpenses,
  setExpense,
  setEditing,
}) {
  const [rowId, setRowId] = useLocalStorage("rowId", "");
  const [contexMenuPosition, setcontexMenuPosition] = useState({});
  const [Category, setCategory] = useState("All");
  const [sort, setSort] = useState(null);

  const filterdExpese =
    Category === "All"
      ? Expenses
      : Expenses.filter((e) => e.category === Category);
  const totalAmount = filterdExpese.reduce(
    (sum, item) => sum + parseInt(item.amount),
    0,
  );

  const sortedExpense = [...filterdExpese].sort((a, b) => {
    if (sort == "asc") {
      return a.amount - b.amount;
    }
    if (sort == "desc") {
      return b.amount - a.amount;
    }
    return 0;
  });

  return (
    <>
      <ContexMenu
        contexMenuPosition={contexMenuPosition}
        setcontexMenuPosition={setcontexMenuPosition}
        setExpenses={setExpenses}
        rowId={rowId}
        Expenses={Expenses}
        setExpense={setExpense}
        setEditing={setEditing}
      />
      <table
        className="expense-table"
        onClick={() => {
          setcontexMenuPosition({});
        }}
      >
        <thead>
          <tr>
            <th>Title</th>
            <th>
              <select
                onChange={(e) => {
                  setCategory(e.target.value);
                }}
              >
                <option value="All">All</option>
                <option value="Grocery">Grocery</option>
                <option value="Clothes">Clothes</option>
                <option value="Bills">Bills</option>
                <option value="Education">Education</option>
                <option value="Medicine">Medicine</option>
              </select>
            </th>
            <th className="amount-column">
              <div>
                <span>Amount</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="10"
                  viewBox="0 0 384 512"
                  className="arrow up-arrow"
                  onClick={() => setSort("asc")}
                >
                  <title>Ascending</title>
                  <path d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z" />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="10"
                  viewBox="0 0 384 512"
                  className="arrow down-arrow"
                  onClick={() => setSort("desc")}
                >
                  <title onChange={() => setSort("desc")}>Descending</title>
                  <path d="M169.4 470.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 370.8 224 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 306.7L54.6 265.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z" />
                </svg>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedExpense.map(({ id, title, category, amount }) => (
            <tr
              key={id}
              onContextMenu={(e) => {
                e.preventDefault();
                setRowId(id);
                setcontexMenuPosition({
                  left: e.clientX + 4,
                  top: e.clientY + 4,
                });
              }}
            >
              <td>{title}</td>
              <td>{category}</td>
              <td>₹{amount}</td>
            </tr>
          ))}

          <tr>
            <th>Total</th>
            <th> </th>
            <th>₹{totalAmount}</th>
          </tr>
        </tbody>
      </table>
    </>
  );
}
