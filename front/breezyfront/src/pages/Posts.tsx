import React, { useState } from 'react';
import { useCheckValidateJWT } from '../hooks/useCheckValidateJWT';
import { useGetAllPost } from '../hooks/useGetAllPost';
import type { FieldProps } from '../types/FieldProps';
import FormComponent from '../components/formComponent';
import { createPost } from '../services/postService';
import { useCheckIfFirstLogin } from '../hooks/useCheckIfFirstLogin';

const Posts = () => {
    useCheckValidateJWT();
    useCheckIfFirstLogin();

    const { posts, refetch } = useGetAllPost();

    const [formData, setFormData] = useState<{ [key: string]: string }>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value })); // On copie tout l'éat précédent et on modifier la clef
    };

    const handleSubmit = async (e: React.FormEvent) => {
        try {
            e.preventDefault();
            await createPost(formData.content);
            await refetch();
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
            type: 'text',
            required: true,
            placeholder: 'content',
            value: '',
            onChange: handleChange,
        },
    ];

    return (
        <>
            <div id="postContainer">
                <div id="formPost">
                    <FormComponent showTitle={false} title="Post" formData={formData} fields={fields} onChange={handleChange} onSubmit={handleSubmit} />
                </div>
                <div id="listPost">
                    {posts.map((post) => (
                        <div key={post._id} className="card">
                            <span>{post.content}</span>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Posts;
