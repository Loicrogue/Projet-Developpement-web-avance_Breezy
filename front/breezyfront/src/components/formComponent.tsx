import React from 'react';
import Field from './fieldComponent';
import type { FieldProps } from '../types/FieldProps';
import type { FormDataPost, FormDataInfoUserPost, FormDataEdit } from '../types/FormDataPost';

interface RegisterFormProps {
    title: string;
    showTitle: boolean;
    formData: FormDataPost | FormDataInfoUserPost | FormDataEdit;
    fields: FieldProps[];
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onChangeImg: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onSubmit: (e: React.FormEvent) => void;
    cols?: 1 | 2;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ title, showTitle, formData, fields, onChange, onChangeImg, onSubmit, cols = 1 }) => {
    const gridClass = cols === 2 ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4' : 'flex flex-col gap-y-4';

    return (
        <form onSubmit={onSubmit}>
            {showTitle && <h2>{title}</h2>}
            <div className={gridClass}>
                {fields.map(({ name, label, type = 'text', required = false, placeholder, value}, i) => {
                    const value_ = formData[name] ? formData[name] : value;
                    return (
                        <Field
                            key={i}
                            name={name}
                            label={label}
                            type={type}
                            required={required}
                            placeholder={placeholder}
                            //value={value}
                            onChange={type === 'file' ? onChangeImg : onChange}
                            {...({ value: (value_ as string) || '' })}
                        />
                    );
                })}
            </div>
            <div className="flex justify-center">
                <button type="submit" className="border-2 text-white bg-green-breezy font-bold py-1 px-4 rounded-xl cursor-pointer mt-5 hover:bg-white hover:text-green-breezy transition duration-300">
                    {title}
                </button>
            </div>
        </form>
    );
};

export default RegisterForm;
