import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function ProfilePictureUploader() {
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [preview, setPreview] = useState<string>('');
    const { t } = useTranslation();
    const blankImage = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setPreview(imageUrl);
        }
    };

    const handleButtonClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="flex items-center justify-center p-5 space-x-4">
            <img src={preview || blankImage} alt="profilePicture" className="w-24 h-24 rounded-full border-2 bg-white border-green-breezy object-cover" />

            <div className="flex flex-col space-y-2">
                <span className="text-lg font-semibold">{t('pages.configProfil.picture')}</span>

                <button
                    type="button"
                    onClick={handleButtonClick}
                    className="bg-white px-2 border-green-breezy border-2 rounded-xl text-green-breezy font-bold cursor-pointer hover:bg-green-breezy hover:text-white transition duration-300"
                >
                    {t('pages.configProfil.addPicture')}
                </button>

                <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
            </div>
        </div>
    );
}
