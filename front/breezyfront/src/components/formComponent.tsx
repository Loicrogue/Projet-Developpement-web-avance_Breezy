import React from 'react';
import Field from './fieldComponent';
import type { FieldProps } from '../types/FieldProps';
import type { FormDataPost, FormDataInfoUserPost } from '../types/FormDataPost';

interface RegisterFormProps {
    title: string;
    showTitle: boolean;
    formData: FormDataPost | FormDataInfoUserPost;
    fields: FieldProps[];
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onChangeImg: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onSubmit: (e: React.FormEvent) => void;
}

const RegisterForm: React.FC<RegisterFormProps> = ({
    title,
    showTitle,
    formData,
    fields,
    onChange,
    onChangeImg,
    onSubmit,
}) => {
    return (
    <>
        <form onSubmit={onSubmit}>
            {showTitle && <h2>{title}</h2>}

            {fields.map(({ name, label, type = 'text', required = false, placeholder }, i) => {
                const value = formData[name];

                return (
                    <Field
                        key={i}
                        name={name}
                        label={label}
                        type={type}
                        required={required}
                        placeholder={placeholder}
                        onChange={type === 'file' ? onChangeImg : onChange}
                        {...(type !== 'file' && { value: (value as string) || '' })}
                    />
                );
            })}

            <div className="flex justify-center">
                <button
                    type="submit"
                    className="border-2 text-white bg-green-breezy font-bold py-1 px-4 rounded-xl cursor-pointer mt-5 hover:bg-white hover:text-green-breezy transition duration-300"
                >
                    {title}
                </button>
            </div>
        </form>
    </>
    );
};

export default RegisterForm;
