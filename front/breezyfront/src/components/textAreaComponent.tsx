import React from 'react';
import type { FieldProps } from '../types/FieldProps';

const FieldTextArea: React.FC<FieldProps> = ({ name, label, value, required = false, placeholder = '', onChange }) => {
    return (
        <div className="mb-5">
            <label htmlFor={name} className="block text-breezy font-bold mb-1">
                {label}
            </label>
            <textarea
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                className="bg-white border border-green-breezy rounded-xl p-2 w-full resize-none"
                rows={5}
            />
        </div>
    );
};

export default FieldTextArea;
