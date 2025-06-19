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
                <span className="text-lg text-breezy font-semibold">{t('pages.profilRegister.picture')}</span>

                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-green-breezy px-2 border-green-breezy border-2 rounded-xl text-white font-bold cursor-pointer hover:bg-white hover:text-green-breezy transition duration-300"
                >
                    {t('pages.profilRegister.addPicture')}
                </button>

                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
            </div>
        </div>
    );
}
