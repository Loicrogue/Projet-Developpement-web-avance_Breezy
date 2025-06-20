// hooks/useSearch.ts
import { useEffect, useState } from 'react';
import { searchUsers } from '../services/userService';
import type { SearchResult, SearchResultTags } from '../types/SearchType';
import { searchTags } from '../services/postService';

type Target = {
    users: boolean;
    tags: boolean;
};

export function useSearch(written: string, target: Target) {
    const [searchResults, setSearchResults] = useState<SearchResult[]>([]);

    useEffect(() => {
        const getResults = async () => {
            let resultsUsers: SearchResult[] = [];
            let resultsTags: SearchResultTags = {tags : [], posts : [] };

            if (target.users) {
                resultsUsers = await searchUsers(written);
            }

            if (target.tags) {
                resultsTags = await searchTags(written);
            }
            console.log(resultsTags)
            setSearchResults([...resultsUsers, ...resultsTags.tags].slice(0, 6));
        };
        if (written.trim() === '') {
            setSearchResults([]); // efface les résultats
        }
        getResults();
    }, [written]);

    return searchResults;
}
