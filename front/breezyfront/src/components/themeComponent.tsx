import React from 'react';
import { useTranslation } from 'react-i18next';

const ThemeComponent = () => {
    
    const { t } = useTranslation();

    return (
        <>
            <div className='flex flex-row items-center mb-10 gap-4'>
                <div className="grow text-2xl mb-10 select-none">{t('pages.settings.theme')}</div>
                <div className="grow flex flex-col text-green-breezy border-2 rounded-md select-none">
                    <button className="text-green-breezy hover:text-white h-10 hover:bg-green-breezy transition duration-300">{t('pages.settings.themeOptions.light')}</button>
                </div>
                <div className="grow flex flex-col text-green-breezy border-2 rounded-md select-none">
                    <button className="text-green-breezy hover:text-white h-10 hover:bg-green-breezy transition duration-300">{t('pages.settings.themeOptions.dark')}</button>
                </div>
            </div>
        </>
    );
};

export default ThemeComponent;
