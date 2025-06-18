import React from 'react';
import Field from './fieldComponent';
import type { FieldProps } from '../types/FieldProps';

type FormData = { [key: string]: string };

interface RegisterFormProps {
    title: string;
    showTitle: boolean;
    formData: FormData;
    fields: FieldProps[];
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onSubmit: (e: React.FormEvent) => void;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ title, showTitle, formData, fields, onChange, onSubmit }) => {
    return (
        <form onSubmit={onSubmit}>
            {showTitle && <h2>{title}</h2>}

            {fields.map(({ name, label, type = 'text', required = false, placeholder }, i) => (
                <Field key={i} name={name} label={label} type={type} required={required} placeholder={placeholder} value={formData[name] || ''} onChange={onChange} />
            ))}

            <div className="flex justify-center">
                <button type="submit" className="border-2 border-green-breezy text-white bg-green-breezy font-bold py-1 px-4 rounded-xl cursor-pointer mt-5 hover:bg-white hover:text-green-breezy transition duration-300">
                    {title}
                </button>
            </div>
        </form>
    );
};

export default RegisterForm;
