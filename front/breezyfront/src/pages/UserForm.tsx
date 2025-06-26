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
import SignOutComponent from '../components/signOutComponent.tsx';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import type { FormDataInfoUserPost } from '../types/FormDataPost.ts';
import FormComponent from '../components/formComponent.tsx';

const UserForm = () => {
    const navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { t } = useTranslation();

    useCheckValidateJWT();

    const [formData, setFormData] = useState<FormDataInfoUserPost>({
        pseudo: '',
        at: '',
        bio: '',
        adress: '',
        birthday: null,
        image: null,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleChangeImg = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (e.target instanceof HTMLInputElement && e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            const { name } = e.target;

            setFormData((prev) => ({
                ...prev,
                [name]: file,
            }));
        }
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
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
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
            value: '',
            onChange: handleChange,
        },
        {
            name: 'at',
            label: t('pages.profilRegister.arobase'),
            type: 'text',
            required: true,
            placeholder: '@',
            value: '',
            onChange: handleChange,
        },
        {
            name: 'bio',
            label: t('pages.profilRegister.description'),
            type: 'textarea',
            required: false,
            placeholder: t('pages.profilRegister.descriptionPlaceHolder'),
            value: formData['bio'] || '',
            onChange: handleChange,
        },
        {
            name: 'adress',
            label: t('pages.profilRegister.location'),
            type: 'text',
            required: false,
            placeholder: t('pages.profilRegister.locationPlaceholder'),
            value: formData['adress'] || '',
            onChange: handleChange,
        },
        {
            name: 'birthday',
            label: t('pages.profilRegister.birthday'),
            type: 'date',
            required: true,
            placeholder: '',
            value: '',
            onChange: handleChange,
        },
        {
            name: 'image',
            label: t('pages.profilRegister.picture'),
            type: 'file',
            required: false,
            placeholder: t('pages.profilRegister.addPicture'),
            value: '',
            onChange: handleChangeImg,
        },
    ];

    return (
        <div className="fixed inset-0 bg-background-breezy overflow-auto">
            <div className="absolute inset-0 bg-container-breezy shadow-xl rounded-xl m-5">
                <LogoComponent />
                <div className="absolute bottom-0 left-0">
                    <ParametersComponent onClick={() => setIsModalOpen(true)} />
                </div>
                <ModalComponent isOpen={isModalOpen} height="auto" width="35%" onClose={() => setIsModalOpen(false)}>
                    <TraductionComponent />
                    <ThemeComponent />
                    <SignOutComponent />
                </ModalComponent>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.3 }}
                    className="absolute top-1/2 left-1/2 w-1/2 h-auto -translate-x-1/2 -translate-y-1/2"
                >
                    <div className="flex h-full rounded-xl shadow-xl bg-child-container-breezy overflow-hidden">
                        <div className="w-full flex flex-col items-center justify-center p-8">
                            <span className="font-bold text-3xl mb-10 select-none text-breezy">{t('pages.profilRegister.titleCreateProfile')}</span>
                            <div>
                                <FormComponent
                                    title={t('pages.register.createButton')}
                                    showTitle={false}
                                    formData={formData}
                                    fields={fields}
                                    onChange={handleChange}
                                    onChangeImg={handleChangeImg}
                                    onSubmit={handleSubmit}
                                    cols={2}
                                />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default UserForm;
