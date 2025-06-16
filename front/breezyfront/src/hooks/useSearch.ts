// hooks/useSearch.ts
import { useEffect, useState } from "react";
import { searchUsers } from "../services/userService";
import type { SearchResult } from "../types/SearchType";

type Target = {
  users: boolean;
  posts: boolean;
};

export function useSearch(written: string, target: Target) {
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);

  useEffect(() => {
    const getResults = async () => {
      let resultsUsers: SearchResult[] = [];
      //let resultsPosts: SearchResult[] = [];

      if (target.users) {
        resultsUsers = await searchUsers(written);
      }

      if (target.posts) {
        // resultsPosts = await searchPosts(written);
      }

      setSearchResults([...resultsUsers]); //, ...resultsPosts
    };

    if (written.trim() !== "") {
      getResults();
    }
  }, [written]);

  return(searchResults);
}
