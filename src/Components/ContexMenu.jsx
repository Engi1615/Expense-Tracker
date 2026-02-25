export function ContexMenu({
  contexMenuPosition,
  setcontexMenuPosition,
  setExpenses,
  rowId,
  Expense,
}) {
  if (!contexMenuPosition.left) return;
  return (
    <>
      <div className="context-menu" style={{ ...contexMenuPosition }}>
        <div
          onClick={() => {
            set;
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
