import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

type Props = {
    value?: string; // Data URL venant du parent
    onChange: (dataUrl: string) => void; // callback vers le parent
};

export default function ProfilePictureComponent({ value, onChange }: Props) {
    const { t } = useTranslation();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string>(value || '');

    const blankImage = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const objectUrl = URL.createObjectURL(file);
        setPreview(objectUrl);
        onChange(objectUrl);
    };

    return (
        <div className="flex items-center justify-center p-5 space-x-4">
            <img src={preview || blankImage} alt="profile" className="w-24 h-24 rounded-full border-2 bg-white border-green-breezy object-cover" />

            <div className="flex flex-col space-y-2">
                <span className="text-lg font-semibold">{t('pages.configProfil.picture')}</span>

                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-white px-2 border-green-breezy border-2 rounded-xl text-green-breezy font-bold cursor-pointer hover:bg-green-breezy hover:text-white transition duration-300"
                >
                    {t('pages.configProfil.addPicture')}
                </button>

                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
            </div>
        </div>
    );
}
