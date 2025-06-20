export type SearchResult = { id: number; name: string; type: string };

export type SearchResultFill = { name: string; start: number, end :number, inputRef : React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>};


export type SearchBarProps = {
    onSelect: (id: number, type: string) => void;
    searchUsers?: boolean;
    searchTags?: boolean;
    placeholderEntry?: string;
    classNameEntry?: string;
};
