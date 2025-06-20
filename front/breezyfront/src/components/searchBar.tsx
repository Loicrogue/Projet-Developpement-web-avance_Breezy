import {useSearch} from "../hooks/useSearch"
import React from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export const SearchBar = () => {
  const { t } = useTranslation();
  const [written, setWritten] = useState<string>("");
  const searchResults = useSearch(written, { users: true, tags: true });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(searchResults);
    setWritten(e.target.value);
  };
  const handleClick = (postId : number) => {

  };

  return (
    <div>
      <input className="text-breezy" type="text" onChange={handleChange} placeholder={t('pages.profil.middleBar.searchBar.searchBarPlaceholder')} />
      <ul className="text-breezy ">
        {searchResults.map((result, index) => (
          <li key={`${result.id}-${index}`} onClick={() => handleClick(result.id)}>{result.name}</li>
        ))}
      </ul>
    </div>
  );
};