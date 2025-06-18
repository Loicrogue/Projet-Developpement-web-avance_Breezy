import React from 'react';
import { useTranslation } from 'react-i18next';

const ThemeComponent = () => {
    const { t } = useTranslation();
    const [selectedTheme, setSelectedTheme] = React.useState(() => localStorage.getItem('theme') || 'light');

    const handleThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const theme = e.target.value;
        setSelectedTheme(theme);

        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    };

    React.useEffect(() => {
        if (selectedTheme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [selectedTheme]);

    return (
        <div className='flex flex-row items-center mb-10'>
            <div className="grow text-2xl mb-10 select-none">
                {t('pages.settings.theme')}
            </div>
            <div className="grow flex flex-col text-green-breezy border-2 rounded-md select-none">
                <select
                    className="text-green-breezy h-10 transition duration-300 px-2 focus:outline-none select-none"
                    value={selectedTheme}
                    onChange={handleThemeChange}
                >
                    <option value="light">
                        {t('pages.settings.themeOptions.light')}
                    </option>
                    <option value="dark">
                        {t('pages.settings.themeOptions.dark')}
                    </option>
                </select>
            </div>
        </div>
    );
};

export default ThemeComponent;