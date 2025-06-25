import React, { useState, useEffect } from 'react';
import FormComponent from '../formComponent';
import type { FieldProps } from '../../types/FieldProps';
import { updateProfil } from '../../services/profilService';
import type { profilInfos } from '../../types/ProfilType';
import { useTranslation } from 'react-i18next';
import { useCheckValidateJWT } from '../../hooks/useCheckValidateJWT';
import type { FormDataInfoUserPost } from '../../types/FormDataPost';

type UpdateProfilInfosProps = {
    actualProfilInfos: profilInfos;
    onClose: () => void;
};

const updateProfilInfos = ({ actualProfilInfos, onClose }: UpdateProfilInfosProps) => {
    const { t } = useTranslation();

    const [formData, setFormData] = useState<FormDataInfoUserPost>({
        pseudo: '',
        at: '',
        bio: '',
        adress: '',
        birthday: null,
        image: null,
    });

    useEffect(() => {
        if (actualProfilInfos) {
            setFormData({
                pseudo: actualProfilInfos.pseudo || '',
                at: actualProfilInfos.at || '',
                bio: actualProfilInfos.bio || '',
                adress: '',
                birthday: null,
                image: null,
            });
        }
    }, [actualProfilInfos]);

    useCheckValidateJWT();
    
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

    const handleSubmit2 = async (e: React.FormEvent) => {
        try {
            const accessToken: string | null = localStorage.getItem('accessToken');
            if (!accessToken) return;
            e.preventDefault();
            const responseRegister = await UserInfos(formData, accessToken);
            if (responseRegister.status === 200) {
                navigate('/profile');
            }
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            console.log(error);
            if (error.response) alert(error.response.data.error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        try {
            e.preventDefault();
            // Convert formData values to strings for updateProfil
            const stringFormData: { [key: string]: string } = {};
            Object.entries(formData).forEach(([key, value]) => {
                if (value instanceof File) {
                    // If you need to send file name or base64, adjust here
                    stringFormData[key] = value.name;
                } else if (value instanceof Date) {
                    stringFormData[key] = value.toISOString();
                } else if (value === null || value === undefined) {
                    stringFormData[key] = '';
                } else {
                    stringFormData[key] = value.toString();
                }
            });
            await updateProfil(stringFormData);
            alert(t('pages.profilRegister.alertMessage'));
            onClose();
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            console.log(error);
            if (error.response) alert(error.response.data.error);
        }
        setFormData({
            pseudo: '',
            at: '',
            bio: '',
            adress: '',
            birthday: null,
            image: null,
        });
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
                name: 'image',
                label: t('pages.profilRegister.picture'),
                type: 'file',
                required: false,
                placeholder: t('pages.profilRegister.addPicture'),
                value: '',
                onChange: handleChangeImg,
            },
        ];

    return <FormComponent title={t('pages.profilRegister.saveConfigButton')} showTitle={false} formData={formData} fields={fields} onChange={handleChange} onChangeImg={handleChangeImg} onSubmit={handleSubmit} />;
};

export default updateProfilInfos;
