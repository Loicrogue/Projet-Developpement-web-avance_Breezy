import type { PostType } from "./PostType";

export type SearchResult = { id: number; name: string; type: string };
export type SearchResultTags = {    tags : SearchResult[],
                                    posts : PostType[] };

export type SearchResultFill = { name: string; start: number, end :number, inputRef : React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>};


export type SearchBarProps = {
    onSelect: (id: number, type: string, name :string) => void;
    searchUsers?: boolean;
    searchTags?: boolean;
    placeholderEntry?: string;
    classNameEntry?: string;
};
