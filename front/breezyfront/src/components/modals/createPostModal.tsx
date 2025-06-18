import React from 'react';
import { useCheckValidateJWT } from '../../hooks/useCheckValidateJWT';
import type { FieldProps } from '../../types/FieldProps';
import FormComponent from '../../components/formComponent';
import { useCheckIfFirstLogin } from '../../hooks/useCheckIfFirstLogin';

type FormData = { [key: string]: string };

type CreatePostModalProps = {
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onPostCreated: (e: React.FormEvent) => void;
    formData: FormData;
};

const CreatePostModal: React.FC<CreatePostModalProps> = ({ onPostCreated, handleChange, formData }) => {
    useCheckValidateJWT();
    useCheckIfFirstLogin();

    const fields: FieldProps[] = [
        {
            name: 'content',
            label: 'Content',
            type: 'textarea',
            required: true,
            placeholder: 'content',
            value: '',
            onChange: handleChange,
        },
    ];

    return <FormComponent showTitle={false} title="Post" formData={formData} fields={fields} onChange={handleChange} onSubmit={onPostCreated} />;
};

export default CreatePostModal;
