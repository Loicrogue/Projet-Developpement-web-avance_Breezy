import React from 'react';
import { useTranslation } from 'react-i18next';

const ThemeComponent = () => {
    const { t } = useTranslation();
    
    return (
        <>
            <div className='flex flex-row items-center mb-10'>
                <div className="grow text-2xl mb-10 select-none ">{t('pages.settings.theme')}</div>
                <div className="grow flex flex-col text-green-breezy border-2 rounded-md select-none">
                    <select className="text-green-breezy h-10 transition duration-300 px-2 focus:outline-none select-none"
                    >
                        <option value="fr" >
                            {t('pages.settings.themeOptions.light')}
                        </option>
                        <option value="en" className="hover:text-white hover:bg-green-breezy">
                            {t('pages.settings.themeOptions.dark')}
                        </option>
                    </select>
                </div>
            </div>
        </>
    );
};

export default ThemeComponent;
