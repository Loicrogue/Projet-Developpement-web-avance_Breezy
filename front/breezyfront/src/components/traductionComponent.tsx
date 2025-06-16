import React from 'react';
import { useTranslation } from 'react-i18next';

const TraductionComponent = () => {
    const { t, i18n } = useTranslation();
    
    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng);
    };
    
    return (
        <>
            <div className="font-bold text-3xl mb-10 select-none">{t('pages.settings.title')}</div>
            <div className='flex flex-row items-center mb-10 gap-4'>
                <div className="grow text-2xl mb-10 select-none">{t('pages.settings.language')}</div>
                <div className="grow flex flex-col text-green-breezy border-2 rounded-md select-none">
                    <button className="text-green-breezy hover:text-white h-10 hover:bg-green-breezy transition duration-300" onClick={() => changeLanguage('fr')}>{t('pages.settings.languageOptions.fr')}</button>
                </div>
                <div className="grow flex flex-col text-green-breezy border-2 rounded-md select-none">
                    <button className="text-green-breezy hover:text-white h-10 hover:bg-green-breezy transition duration-300" onClick={() => changeLanguage('en')}>{t('pages.settings.languageOptions.en')}</button>
                </div>
            </div>
        </>
    );
};

export default TraductionComponent;
