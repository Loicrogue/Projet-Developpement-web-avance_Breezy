import { useCheckValidateJWT } from '../../hooks/useCheckValidateJWT';
import { useCheckIfFirstLogin } from '../../hooks/useCheckIfFirstLogin';
import { useState, useEffect } from 'react';
import { getProfilInfos } from '../../services/profilService';
import { getPostByUserId } from '../../services/postService';
import type { profilInfos } from '../../types/ProfilType';
import type { PostType } from '../../types/PostType';
import React from 'react';

type ViewAnotherUserProfilProps = {
    idUser: number;
};

const ViewAnotherUserProfil: React.FC<ViewAnotherUserProfilProps> = ({ idUser }) => {
    useCheckValidateJWT();
    useCheckIfFirstLogin();

    const [responsePostsFromTag, setresponsePostsFromTag] = useState<profilInfos>();
    const [responsePostRegister, setResponsePostRegister] = useState<PostType[]>([]);

    const fetchData = async () => {
        try {
            const response = await getProfilInfos(idUser);
            setresponsePostsFromTag(response);
            
            const responsePost = await getPostByUserId(idUser);
            setResponsePostRegister(responsePost);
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
            <div> user : {responsePostsFromTag?.at}</div>
            <div> user : {responsePostsFromTag?.pseudo}</div>
            <div>
                post :{' '}
                {responsePostRegister.map((post) => (
                    <div key={post._id}>{post.content}</div>
                ))}
            </div>
        </>
    );
};

export default ViewAnotherUserProfil;
