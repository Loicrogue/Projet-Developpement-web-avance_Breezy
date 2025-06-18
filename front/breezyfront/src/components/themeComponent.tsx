import React from 'react';
import { Listbox } from '@headlessui/react';
import { useTranslation } from 'react-i18next';

const themes = [
  { code: 'light', labelKey: 'pages.settings.themeOptions.light' },
  { code: 'dark', labelKey: 'pages.settings.themeOptions.dark' },
];

const ThemeComponent = () => {
  const { t } = useTranslation();
  const [selectedTheme, setSelectedTheme] = React.useState(
    themes.find(theme => theme.code === (localStorage.getItem('theme') || 'light')) || themes[0]
  );

  const handleThemeChange = (theme: typeof selectedTheme) => {
    setSelectedTheme(theme);

    if (theme.code === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme.code);
  };

  React.useEffect(() => {
    if (selectedTheme.code === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [selectedTheme]);

  return (
    <div className='z-10'>
        <div className='flex flex-row items-center mb-10'>
        <div className="grow text-breezy text-2xl mb-10 select-none">{t('pages.settings.theme')}</div>
            <Listbox value={selectedTheme} onChange={handleThemeChange}>
            <div className="relative w-40">
                <Listbox.Button className="relative w-full cursor-pointer rounded-lg border-2 border-green-breezy bg-child-container-breezy py-2 pl-3 pr-10 text-left text-green-breezy shadow-md focus:outline-none">
                <span className="block truncate">{t(selectedTheme.labelKey)}</span>
                </Listbox.Button>
                <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-child-container-breezy py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none z-20">
                {themes.map((theme) => (
                    <Listbox.Option
                    key={theme.code}
                    value={theme}
                    className={({ active }) =>
                        `relative cursor-pointer select-none py-2 pl-10 pr-4 ${
                        active ? 'bg-green-breezy text-breezy' : 'text-breezy'
                        }`
                    }
                    >
                    {({ selected }) => (
                        <>
                        <span className={`block truncate ${selected ? 'font-medium' : 'font-normal'}`}>
                            {t(theme.labelKey)}
                        </span>
                        {selected && (
                            <span className="absolute left-2 top-2"></span>
                        )}
                        </>
                    )}
                    </Listbox.Option>
                ))}
                </Listbox.Options>
            </div>
            </Listbox>
        </div>
    </div>
  );
};

export default ThemeComponent;