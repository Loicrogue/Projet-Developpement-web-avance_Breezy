import {useSearch} from "../hooks/useSearch"
import React from "react";
import { useState } from "react";

export const SearchBar = () => {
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
      <input type="text" onChange={handleChange} placeholder="Rechercher..." />
      <ul>
        {searchResults.map((result, index) => (
          <li key={`${result.id}-${index}`} onClick={() => handleClick(result.id)}>{result.name}</li>
        ))}
      </ul>
    </div>
  );
};