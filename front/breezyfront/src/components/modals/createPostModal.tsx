import React, { useEffect } from 'react';
import { useCheckValidateJWT } from '../../hooks/useCheckValidateJWT';
import type { FieldProps } from '../../types/FieldProps';
import FormComponent from '../../components/formComponent';
import { useCheckIfFirstLogin } from '../../hooks/useCheckIfFirstLogin';
import type { FormDataPost } from '../../types/FormDataPost';



type CreatePostModalProps = {
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onPostCreated: (e: React.FormEvent) => void;
    formData: FormDataPost;
    handleChangeImg: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
};

const CreatePostModal: React.FC<CreatePostModalProps> = ({ onPostCreated, handleChange, formData, handleChangeImg }) => {
    useCheckValidateJWT();
    useCheckIfFirstLogin();

    // Focus dès que le composant est monté
    useEffect(() => {
        const textarea = document.querySelector('textarea[name="content"]') as HTMLTextAreaElement | null;
        textarea?.focus();
    }, []);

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
        {
            name: 'image',
            label: 'image',
            type: 'file',
            required: false,
            placeholder: 'image',
            value: '',
            onChange: handleChangeImg,
        }
    ];
    return <FormComponent showTitle={false} title="Post" formData={formData} fields={fields} onChange={handleChange} onChangeImg={handleChangeImg} onSubmit={onPostCreated} />;
};

export default CreatePostModal;
