import {useSearch} from "../hooks/useSearch"
import React from "react";
import { useState } from "react";

export const SearchBar = () => {
  const [written, setWritten] = useState<string>("");
  const searchResults = useSearch(written, { users: true, posts: false });
  console.log("..", searchResults);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setWritten(e.target.value);
  };

  return (
    <div>
      <input type="text" onChange={handleChange} placeholder="Rechercher..." />
      <ul>
        {searchResults.map((result) => (
          <li key={result.id}>{result.name}</li>
        ))}
      </ul>
    </div>
  );
};