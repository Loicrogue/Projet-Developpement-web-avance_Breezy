import { useCheckValidateJWT } from '../../hooks/useCheckValidateJWT';
import { useCheckIfFirstLogin } from '../../hooks/useCheckIfFirstLogin';
import { useState, useEffect } from 'react';
import type { PostType } from '../../types/PostType';
import React from 'react';
import { searchTags } from '../../services/postService';
import type { SearchResultTags } from '../../types/SearchType';

type ViewPostsFromTagProps = {
    name: string;
};

const ViewPostsFromTag: React.FC<ViewPostsFromTagProps> = ({ name }) => {
    useCheckValidateJWT();
    useCheckIfFirstLogin();

    const [responsePostsFromTag, setresponsePostsFromTag] = useState<PostType[]>([]);

    const fetchData = async () => {
        try {
            
            let response: SearchResultTags = {tags : [], posts : [] };
            const getResults = async () => {
                response = await searchTags(name);
                
                setresponsePostsFromTag(response.posts);
            }
            getResults();
            console.log("name:", responsePostsFromTag);

        } catch (error) {
            console.error("Erreur lors de l'enregistrement :", error);
        }
    };

    useEffect(() => {
        fetchData().catch((error) => {
            console.error(error);
        });
    }, []);

    return (
        <>
        { responsePostsFromTag && (responsePostsFromTag.map( post => {
            return (
                <React.Fragment key={post._id}>
                    <div>user : {post.content}</div>
                    <div>isPublished : {post.isPublished.toString()}</div>
                </React.Fragment>
        );
        }))}
        </>
    );
};

export default ViewPostsFromTag;
