import React from "react";
import type { FieldProps } from "../types/FieldProps";

const Field: React.FC<FieldProps> = ({
  name,
  label,
  type = "text",
  value,
  required = false,
  placeholder = "",
  onChange,
}) => {
  return (
    <div style={{ marginBottom: "1vh" }}>
      <label style={{ display: "block", marginBottom: "0.25vh" }}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        required={required}
        style={{
          padding: "0.5vw",
          width: "100%",
          border: "1px solid #ccc",
          borderRadius: "4px",
        }}
      />
    </div>
  );
};

export default Field;
