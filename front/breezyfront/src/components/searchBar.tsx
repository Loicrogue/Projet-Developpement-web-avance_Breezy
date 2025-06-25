import React, { useState, useRef, useEffect } from 'react';
import { useSearch } from '../hooks/useSearch';
import type { SearchBarProps } from '../types/SearchType';
import { useTranslation } from 'react-i18next';

export const SearchBar: React.FC<SearchBarProps> = ({
    onSelect,
    searchUsers = true,
    searchTags = true,
    classNameEntry = 'w-full bg-transparent outline-none text-breezy placeholder-gray-400 rounded px-4 py-2 text-breezy',
}) => {
    const { t } = useTranslation();
    const [written, setWritten] = useState<string>('');
    const [isFocused, setIsFocused] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const searchResults = useSearch(written, { users: searchUsers, tags: searchTags });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setWritten(e.target.value);
    };

    const handleClick = (postId: number, type: string, name: string) => {
        setWritten('');
        setIsFocused(false);
        onSelect(postId, type, name);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsFocused(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="relative w-full" ref={containerRef}>
            <input
                type="text"
                placeholder={t('pages.profil.middleBar.searchBar.searchBarPlaceholder')}
                className={classNameEntry}
                value={written}
                onChange={handleChange}
                onFocus={() => setIsFocused(true)}
            />
            {isFocused && (
                <ul className="absolute z-10 mt-1 w-full bg-child-container-breezy border border-gray-200 rounded shadow-lg hover:text-black max-h-60 overflow-y-auto text-breezy">
                    {written.length < 1 ? (
                        <li className="px-4 py-2 text-gray-500 italic">{t('pages.home.middleBar.secondTopBox.messageBase')}</li>
                    ) : searchResults.length > 0 ? (
                        searchResults.map((result, index) => (
                            <li key={`${result.id}-${index}`} onClick={() => handleClick(result.id, result.type, result.name)} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                {result.name}
                            </li>
                        ))
                    ) : (
                        <li className="px-4 py-2 text-gray-500 italic">
                            {t('pages.home.middleBar.secondTopBox.noResult')}&quot;{written}&quot;
                        </li>
                    )}
                </ul>
            )}
        </div>
    );
};
