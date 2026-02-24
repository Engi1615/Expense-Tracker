export function Input({ label, errorMsg, id, name, value, onChange }) {
  return (
    <div className="input-container">
      <label htmlFor={id}>{label}</label>
      <input id={id} name={name} value={value} onChange={onChange} />
      <p className="error-Msg">{errorMsg}</p>
    </div>
  );
}
