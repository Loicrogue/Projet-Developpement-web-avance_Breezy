import React, { useState, useEffect } from 'react';
import FormComponent from '../formComponent';
import type { FieldProps } from '../../types/FieldProps';
import { saveProfilInfos } from '../../services/profilService';
import type { profilInfos } from '../../types/ProfilType';

type saveProfilInfosProps = {
    actualProfilInfos: profilInfos;
    onClose: () => void;
};

const updateProfilInfos = ({ actualProfilInfos, onClose }: saveProfilInfosProps) => {
    const [formData, setFormData] = useState<{ [key: string]: string }>({});

    useEffect(() => {
        if (actualProfilInfos) {
            setFormData({
                pseudo: actualProfilInfos.pseudo || '',
                at: actualProfilInfos.at || '',
                bio: actualProfilInfos.bio || '',
                pp: '',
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
            alert('Profil mis à jour avec succès !');
            onClose();
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            console.log(error);
            if (error.response) alert(error.response.data.error);
        }
        setFormData({});
    };

    const fields: FieldProps[] = [
        {
            name: 'pseudo',
            label: 'Pseudo',
            type: 'text',
            required: true,
            placeholder: '',
            value: formData.pseudo,
            onChange: handleChange,
        },
        {
            name: 'at',
            label: 'Identifiant',
            type: 'text',
            required: true,
            placeholder: '@',
            value: formData.at,
            onChange: handleChange,
        },
        {
            name: 'bio',
            label: 'Biographie',
            type: 'textarea',
            required: false,
            placeholder: 'I am ...',
            value: formData.bio,
            onChange: handleChange,
        },
        {
            name: 'pp',
            label: 'Photo de profil',
            type: 'file',
            required: false,
            placeholder: '',
            value: formData.pp,
            onChange: handleChange,
        },
    ];

    return <FormComponent title="Changer les infos de profil" showTitle={false} formData={formData} fields={fields} onChange={handleChange} onSubmit={handleSubmit} />;
};

export default updateProfilInfos;
