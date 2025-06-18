import React, { useState } from 'react';
import { useCheckValidateJWT } from '../../hooks/useCheckValidateJWT';
import type { FieldProps } from '../../types/FieldProps';
import FormComponent from '../../components/formComponent';
import { createPost } from '../../services/postService';
import { useCheckIfFirstLogin } from '../../hooks/useCheckIfFirstLogin';

type CreatePostModalProps = {
    onPostCreated: () => void;
};

const CreatePostModal: React.FC<CreatePostModalProps> = ({ onPostCreated }) => {
    useCheckValidateJWT();
    useCheckIfFirstLogin();
    const [formData, setFormData] = useState<{ [key: string]: string }>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value })); // On copie tout l'éat précédent et on modifier la clef
    };

    const handleSubmit = async (e: React.FormEvent) => {
        try {
            e.preventDefault();
            await createPost(formData.content);
            onPostCreated();
        } catch (error: any) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            console.log(error);
            if (error.response) alert(error.response.data.error);
        }
        setFormData({});
    };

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

    return <FormComponent showTitle={false} title="Post" formData={formData} fields={fields} onChange={handleChange} onSubmit={handleSubmit} />;
};

export default CreatePostModal;
