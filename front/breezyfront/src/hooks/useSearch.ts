// hooks/useSearch.ts
import { useEffect, useState } from "react";
import { searchUsers } from "../services/userService";
import type { SearchResult } from "../types/SearchType";
import { searchTags } from "../services/postService";

type Target = {
  users: boolean;
  tags: boolean;
};

export function useSearch(written: string, target: Target) {
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);

  useEffect(() => {
    const getResults = async () => {
      let resultsUsers: SearchResult[] = [];
      let resultsTags: SearchResult[] = [];

      if (target.users) {
        resultsUsers = await searchUsers(written);
      }

      if (target.tags) {
        resultsTags = await searchTags(written);
      }

      setSearchResults([...resultsUsers]); //, ...resultsPosts
    };
    getResults();
  }, [written]);

  return(searchResults);
}
