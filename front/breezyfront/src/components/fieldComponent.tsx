import React from 'react';
import type { FieldProps } from '../types/FieldProps';

const Field: React.FC<FieldProps> = ({ name, label, type = 'text', value, required = false, placeholder = '', onChange }) => {
    return (
        <div className="mb-5">
            <label className="block font-bold text-breezy">{label} :</label>
            {type === 'textarea' ? (
                <textarea
                    id={name}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    className="bg-child-container-breezy text-breezy border border-green-breezy rounded-xl w-full p-2 h-50 resize-none"
                />
            ) : (
                <input
                    id={name}
                    name={name}
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    className="bg-child-container-breezy text-breezy border border-green-breezy rounded-xl p-2 w-75"
                />
            )}
        </div>
    );
};

export default Field;
