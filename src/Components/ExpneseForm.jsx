export function ExpneseForm({ setExpense }) {
  const handleForm = (event) => {
    event.preventDefault();
    const userData = getFormData(event);
    setExpense((prevState) => {
      const updatedUserData = {
        ...userData,
        id: crypto.randomUUID(),
      };
      return [...prevState, updatedUserData];
    });
    event.target.reset();
  };

  const getFormData = (event) => {
    const formData = new FormData(event.target).entries();
    const userData = {};
    for (const [key, value] of formData) {
      userData[key] = value;
    }
    return userData;
  };
  return (
    <>
      <form className="expense-form" onSubmit={handleForm}>
        <div className="input-container">
          <label htmlFor="title">Title</label>
          <input id="title" name="title" />
        </div>
        <div className="input-container">
          <label htmlFor="category">Category</label>
          <select className="Dropdown-Category" name="category">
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
          <input id="amount" name="amount" />
        </div>
        <button className="add-btn">Add</button>
      </form>
    </>
  );
}
