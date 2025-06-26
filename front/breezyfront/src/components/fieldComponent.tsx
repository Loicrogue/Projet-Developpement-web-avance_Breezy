import React, { useEffect, useState } from 'react';
import type { FieldProps } from '../types/FieldProps';
import { useTranslation } from 'react-i18next';

const Field: React.FC<FieldProps> = ({name, label, type = 'text', value, required = false, placeholder = '', onChange }) => {
    const [fileName, setFileName] = useState<string>('');
    const {t} = useTranslation();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFileName(e.target.files[0].name);
        } else {
            setFileName('');
        }
        onChange(e);
    };

    useEffect(() => {
        if (type === 'file' && value) {
            
            if (typeof value === 'object' && value !== null && 'name' in value) {
                setFileName(value.name);
            } else if (typeof value === 'string') {
                setFileName(value);
            }
        } else {
            setFileName('');
        }
    }, []);

    return (
        <div className="mb-5">
            <label className="block font-bold text-breezy">{label} :</label>

            {type === 'textarea' ? (
                <textarea
                    id={name}
                    name={name}
                    value={typeof value === 'string' ? value : ''}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    className="scrollbar-child-container-breezy bg-child-container-breezy text-breezy border border-green-breezy rounded-xl w-full p-2 h-50 resize-none"
                />
            ) : type === 'file' ? (
                <div>
                    <label
                        htmlFor={name}
                        className="inline-block bg-green-breezy text-white border font-semibold py-2 px-4 rounded-xl cursor-pointer hover:bg-white hover:text-green-breezy transition duration-300"
                    >
                        {placeholder || t('pages.home.addAPost.addMediaButton')}
                    </label>
                    <input
                        id={name}
                        name={name}
                        type="file"
                        onChange={handleFileChange}
                        required={required}
                        className="hidden"
                    />
                    {fileName && (
                        <p className="text-sm text-breezy mt-2">{t('pages.home.addAPost.selectionnedMedia')}{fileName}</p>
                    )}
                </div>
            ) : (
                <input
                    id={name}
                    name={name}
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    className="bg-child-container-breezy text-breezy border border-green-breezy rounded-xl p-2 w-75"
                />
            )}
        </div>
    );
};

export default Field;