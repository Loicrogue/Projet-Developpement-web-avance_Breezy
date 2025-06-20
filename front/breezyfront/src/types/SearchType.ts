export type SearchResult = { id: number; name: string; type: string };

export type SearchBarProps = {
    onSelect: (id: number, type: string) => void;
    searchUsers?: boolean;
    searchTags?: boolean;
    placeholderEntry?: string;
    classNameEntry?: string;
};
