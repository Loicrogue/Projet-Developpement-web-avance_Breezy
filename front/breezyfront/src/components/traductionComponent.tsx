import React from 'react';
import { Listbox } from '@headlessui/react';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';

const languages = [
  { code: 'fr', labelKey: 'pages.settings.languageOptions.fr' },
  { code: 'en', labelKey: 'pages.settings.languageOptions.en' },
  { code: 'es', labelKey: 'pages.settings.languageOptions.es' },
  { code: 'it', labelKey: 'pages.settings.languageOptions.it' },
  { code: 'al', labelKey: 'pages.settings.languageOptions.al' },
];

export default function LanguageSelector() {
  const { t, i18n } = useTranslation();
  const [selected, setSelected] = useState(
    languages.find(lang => lang.code === i18n.language) || languages[0]
  );

  const changeLanguage = (lang: typeof selected) => {
    i18n.changeLanguage(lang.code);
    setSelected(lang);
  };

  return (
    <div className='z-10'>
      <div className="font-bold text-breezy text-3xl mb-10 select-none">{t('pages.settings.title')}</div>
      <div className="flex flex-row items-center mb-10">
        <div className="grow text-breezy text-2xl select-none">{t('pages.settings.language')}</div>
        <Listbox value={selected} onChange={changeLanguage}>
          <div className="relative w-40">
            <Listbox.Button className="relative w-full cursor-pointer rounded-lg border-2 border-green-breezy bg-child-container-breezy py-2 pl-3 pr-10 text-left text-breezy shadow-md focus:outline-none">
              <span className="block truncate">{t(selected.labelKey)}</span>
            </Listbox.Button>
            <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-y-auto rounded-md bg-child-container-breezy py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none z-20">
              {languages.map((lang) => (
                <Listbox.Option
                  key={lang.code}
                  value={lang}
                  className={({ active }) =>
                    `relative cursor-pointer select-none py-2 pl-10 pr-4 ${
                      active ? 'bg-green-breezy text-breezy' : 'text-breezy'
                    }`
                  }
                >
                  {({ selected }) => (
                    <>
                      <span className={`block truncate ${selected ? 'font-medium' : 'font-normal'}`}>
                        {t(lang.labelKey)}
                      </span>
                      {selected && (
                        <span className="absolute left-2 top-2">
                        </span>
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
}

