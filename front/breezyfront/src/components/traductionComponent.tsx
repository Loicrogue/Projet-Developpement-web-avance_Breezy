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
            <div className='flex flex-row items-center mb-10'>
                <div className="grow text-2xl mb-10 select-none ">{t('pages.settings.language')}</div>
                <div className="grow flex flex-col text-green-breezy border-2 rounded-md select-none">
                    <select className="text-green-breezy h-10 transition duration-300 px-2 focus:outline-none select-none"
                        value={i18n.language}
                        onChange={e => changeLanguage(e.target.value)}
                    >
                        <option value="fr" >
                            {t('pages.settings.languageOptions.fr')}
                        </option>
                        <option value="en" className="hover:text-white hover:bg-green-breezy">
                            {t('pages.settings.languageOptions.en')}
                        </option>
                    </select>
                </div>
            </div>
        </>
    );
};

export default TraductionComponent;
