import React, { useState } from "react";
import { useSearch } from "../hooks/useSearch";
import type {SearchBarProps} from "../types/SearchType"

export const SearchBar : React.FC<SearchBarProps> = ({ onSelect, searchUsers=true, searchTags=true, placeholderEntry="Rechercher...", classNameEntry="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400 rounded"}) => {
  const [written, setWritten] = useState<string>("");
  const searchResults = useSearch(written, { users: searchUsers, tags: searchTags });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(searchResults);
    setWritten(e.target.value);
  };
  const handleClick = (id : number, type:string) => {
    console.log("id", id, "type", type, "onselect", onSelect);
      onSelect(id, type);
  };

  return (
    <div>
      <input type="text" onChange={handleChange} placeholder={placeholderEntry} className={classNameEntry} />
      <ul>
        {searchResults.map((result, index) => (
          <li key={`${result.id}-${index}`} onClick={() => handleClick(result.id, result.type)}> {result.name} </li>
        ))}
      </ul>
    </div>
  );
};