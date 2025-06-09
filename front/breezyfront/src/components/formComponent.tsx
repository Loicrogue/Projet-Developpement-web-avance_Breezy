import React from "react";
import Field from "./fieldComponent";
import type { FieldProps } from "../types/FieldProps";

type FormData = { [key: string]: string };

interface RegisterFormProps {
  title: string;
  formData: FormData;
  fields: FieldProps[];
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ title, formData, fields, onChange, onSubmit }) => {
  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 400, margin: "0 auto" }}>
      <h2>{title}</h2>

      {fields.map(({ name, label, type = "text", required = false, placeholder }, i) => (
        <Field
          key={i}
          name={name}
          label={label}
          type={type}
          required={required}
          placeholder={placeholder}
          value={formData[name] || ""}
          onChange={onChange}
        />
      ))}

      <button type="submit" style={{ padding: "0.5rem 1rem" }}>
        {title}
      </button>
    </form>
  );
};

export default RegisterForm;
