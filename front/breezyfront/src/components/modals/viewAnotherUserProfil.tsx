import { useCheckValidateJWT } from '../../hooks/useCheckValidateJWT';
import { useCheckIfFirstLogin } from '../../hooks/useCheckIfFirstLogin';
import { useState, useEffect } from 'react';
import { getProfilInfos } from '../../services/profilService';
import { getPostByUserId } from '../../services/postService';
import type { profilInfos } from '../../types/ProfilType';
import type { Post } from '../../types/PostType';
import React from 'react';

type CreatePostModalProps = {
    idUser : number;
};

const ViewAnotherUserProfil: React.FC<CreatePostModalProps> = ({ idUser }) => {
    useCheckValidateJWT();
    useCheckIfFirstLogin();

    const [responseOtherProfilInfosRegister, setresponseOtherProfilInfosRegister] = useState<profilInfos>();
    const [responsePostRegister, setResponsePostRegister] = useState<Post[]>([]);

    const fetchData = async () => {
            try {
                const response = await getProfilInfos(idUser);
                setresponseOtherProfilInfosRegister(response);
    
                const responsePost = await getPostByUserId(idUser);
                console.log("newpost", responsePost);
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
            <div> user : {responseOtherProfilInfosRegister?.at}</div>
            <div> user : {responseOtherProfilInfosRegister?.pseudo}</div>
            <div>post : {responsePostRegister.map((post) => (
                <div key={post._id}>{post.content}</div>
            ))}</div>
        </>

    )
};

export default ViewAnotherUserProfil;
