import { useState } from "react";

export function Select({
  label,
  errorMsg,
  id,
  name,
  value,
  onChange,
  options,
  defaultValue,
}) {
  return (
    <div className="input-container">
      <label htmlFor={id}>{label}</label>
      <select
        className="Dropdown-Category"
        id={id}
        name={name}
        value={value}
        onChange={onChange}
      >
        {defaultValue && (
          <option value="" hidden>
            {defaultValue}
          </option>
        )}
        {options.map((option, i) => (
          <option key={i} value={option}>
            {option}
          </option>
        ))}
      </select>
      <p className="error-Msg">{errorMsg}</p>
    </div>
  );
}
