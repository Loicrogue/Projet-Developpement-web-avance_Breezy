import React, { useState, useEffect } from 'react';
import FormComponent from '../formComponent';
import type { FieldProps } from '../../types/FieldProps';
import { saveProfilInfos } from '../../services/profilService';
import type { profilInfos } from '../../types/ProfilType';
import { useTranslation } from 'react-i18next';

type saveProfilInfosProps = {
    actualProfilInfos: profilInfos;
    onClose: () => void;
};

const updateProfilInfos = ({ actualProfilInfos, onClose }: saveProfilInfosProps) => {
    const [formData, setFormData] = useState<{ [key: string]: string }>({});
    const {t} = useTranslation();

    useEffect(() => {
        if (actualProfilInfos) {
            setFormData({
                pseudo: actualProfilInfos.pseudo || '',
                at: actualProfilInfos.at || '',
                bio: actualProfilInfos.bio || '',
                pp: actualProfilInfos.pp || '',
            });
        }
    }, [actualProfilInfos]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value })); // On copie tout l'état précédent et on modifier la clef
    };

    const handleSubmit = async (e: React.FormEvent) => {
        try {
            e.preventDefault();
            await saveProfilInfos(formData);
            alert(t('pages.profilRegister.alertMessage'));
            onClose();
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            console.error(error);
            if (error.response) alert(error.response.data.error);
        }
        setFormData({});
    };

    const fields: FieldProps[] = [
        {
            name: 'pseudo',
            label: t('pages.profilRegister.nickname'),
            type: 'text',
            required: true,
            placeholder: '',
            value: formData.pseudo,
            onChange: handleChange,
        },
        {
            name: 'at',
            label: t('pages.profilRegister.arobase'),
            type: 'text',
            required: true,
            placeholder: '@',
            value: formData.at,
            onChange: handleChange,
        },
        {
            name: 'bio',
            label: t('pages.profilRegister.description'),
            type: 'textarea',
            required: false,
            placeholder: t('pages.profilRegister.descriptionPlaceHolder'),
            value: formData.bio,
            onChange: handleChange,
        },
        // {
        //     name: 'pp',
        //     label: t('pages.profilRegister.picture'),
        //     type: 'file',
        //     required: false,
        //     placeholder: t('pages.profilRegister.addPicture'),
        //     value: formData.pp,
        //     onChange: handleChange,
        // },
    ];

    return <FormComponent title={t('pages.profilRegister.saveConfigButton')} showTitle={false} formData={formData} fields={fields} onChange={handleChange} onSubmit={handleSubmit} />;
};

export default updateProfilInfos;
