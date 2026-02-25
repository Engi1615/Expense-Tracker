export function ContexMenu({
  contexMenuPosition,
  setcontexMenuPosition,
  setExpenses,
  rowId,
  Expense,
  Expenses,
  setExpense,
  setEditing,
}) {
  if (!contexMenuPosition.left) return;
  return (
    <>
      <div className="context-menu" style={{ ...contexMenuPosition }}>
        <div
          onClick={() => {
            const findExpense = Expenses.find((singleExpense) => {
              return singleExpense.id === rowId;
            });
            setExpense(findExpense);
            setEditing(rowId);
            setcontexMenuPosition({});
          }}
        >
          Edit
        </div>
        <div
          onClick={() => {
            setExpenses((prevState) =>
              prevState.filter((expense) => expense.id !== rowId),
            );
            setcontexMenuPosition({});
          }}
        >
          Delete
        </div>
      </div>
    </>
  );
}
