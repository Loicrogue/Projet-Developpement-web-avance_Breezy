import React, { useState } from 'react';
import { useCheckValidateJWT } from '../hooks/useCheckValidateJWT';
import type { FieldProps } from '../types/FieldProps';
import { saveUserInfos } from '../services/userService';
import { useNavigate } from 'react-router-dom';
import LogoComponent from '../components/logoComponent.tsx';
import ParametersComponent from '../components/parametersComponent.tsx';
import ModalComponent from '../components/ModalComponent.tsx';
import TraductionComponent from '../components/traductionComponent.tsx';
import ThemeComponent from '../components/themeComponent.tsx';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import ProfilePictureComponent from '../components/profilePictureComponent';
import Field from '../components/fieldComponent';
import FieldTextArea from '../components/textAreaComponent.tsx';

const UserForm = () => {
    const navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { t } = useTranslation();

    useCheckValidateJWT();

    const [formData, setFormData] = useState<{ [key: string]: string }>({
        profilePicture: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handlePictureChange = (dataUrl: string) => {
        setFormData((prev) => ({ ...prev, pp: dataUrl }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        try {
            const accessToken: string | null = localStorage.getItem('accessToken');
            if (!accessToken) return;
            e.preventDefault();
            const responseRegister = await saveUserInfos(formData, accessToken);
            if (responseRegister.status === 200) {
                navigate('/');
            }
        } catch (error: any) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            console.log(error);
            if (error.response) alert(error.response.data.error);
        }
    };

    const fields: FieldProps[] = [
        {
            name: 'pseudo',
            label: t('pages.profilRegister.nickname'),
            type: 'text',
            required: true,
            placeholder: '',
            value: formData['pseudo'] || '',
            onChange: handleChange,
        },
        {
            name: 'at',
            label: t('pages.profilRegister.arobase'),
            type: 'text',
            required: true,
            placeholder: '@',
            value: formData['at'] || '',
            onChange: handleChange,
        },
        {
            name: 'bio',
            label: t('pages.profilRegister.description'),
            type: 'textarea',
            required: false,
            placeholder: t('pages.profilRegister.placeholderDescription'),
            value: formData['bio'] || '',
            onChange: handleChange,
        },
        {
            name: 'adress',
            label: t('pages.profilRegister.location'),
            type: 'text',
            required: false,
            placeholder: t('pages.profilRegister.placeholderLocation'),
            value: formData['adress'] || '',
            onChange: handleChange,
        },
        {
            name: 'birthday',
            label: t('pages.profilRegister.birthday'),
            type: 'date',
            required: true,
            placeholder: '',
            value: formData['birthday'] || '',
            onChange: handleChange,
        },
    ];

    return (
        <div className="fixed inset-0 bg-background-breezy overflow-auto">
            <div className="absolute inset-0 bg-container-breezy shadow-xl rounded-xl m-5">
                <LogoComponent />
                <div className="absolute bottom-0 left-0">
                    <ParametersComponent onClick={() => setIsModalOpen(true)} />
                </div>
                <ModalComponent isOpen={isModalOpen} height="40%" width="35%" onClose={() => setIsModalOpen(false)}>
                    <TraductionComponent />
                    <ThemeComponent />
                </ModalComponent>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.3 }}
                    className="absolute top-1/2 left-1/2 w-1/2 h-3/4 -translate-x-1/2 -translate-y-1/2"
                >
                    <div className="flex h-full rounded-xl shadow-xl bg-child-container-breezy overflow-hidden">
                        <div className="w-full flex flex-col items-center justify-center p-8">
                            <span className="font-bold text-breezy text-3xl mb-10 select-none">{t('pages.profilRegister.title')}</span>
                            <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
                                <div className="grid grid-cols-2 gap-8">
                                    <div className="flex justify-center items-center">
                                        <ProfilePictureComponent value={formData.pp} onChange={handlePictureChange} />
                                    </div>
                                    <div>
                                        <FieldTextArea {...fields.find((f) => f.name === 'bio')!} />
                                    </div>
                                    <div>
                                        <Field {...fields.find((f) => f.name === 'pseudo')!} />
                                    </div>
                                    <div>
                                        <Field {...fields.find((f) => f.name === 'adress')!} />
                                    </div>
                                    <div>
                                        <Field {...fields.find((f) => f.name === 'at')!} />
                                    </div>
                                    <div>
                                        <Field {...fields.find((f) => f.name === 'birthday')!} />
                                    </div>
                                </div>
                                <div className="flex justify-center mt-6">
                                    <button
                                        type="submit"
                                        className="border-2 border-green-breezy text-white bg-green-breezy font-bold py-2 px-6 rounded-xl cursor-pointer hover:bg-white hover:text-green-breezy transition duration-300"
                                    >
                                        {t('pages.profilRegister.saveConfigButton')}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default UserForm;
