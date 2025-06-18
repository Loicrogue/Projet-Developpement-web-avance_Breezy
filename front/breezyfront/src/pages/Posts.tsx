import React, { useState, useEffect } from "react";
import { useCheckValidateJWT } from '../hooks/useCheckValidateJWT';
import { useCheckIfFirstLogin } from '../hooks/useCheckIfFirstLogin';
import { getProfilInfos } from '../services/profilService';
import type { profilInfos } from '../types/ProfilType';
import LogoComponent from '../components/logoComponent.tsx';
import ParametersComponent from '../components/parametersComponent.tsx';
import ModalComponent from '../components/ModalComponent.tsx';
import TraductionComponent from '../components/traductionComponent.tsx';
import ThemeComponent from '../components/themeComponent.tsx';
import { HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import { ChatBubbleOvalLeftEllipsisIcon } from '@heroicons/react/24/outline';
import { EllipsisHorizontalIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';
import MenuComponent from '../components/menuComponent.tsx';
import { MagnifyingGlassIcon, ArrowPathIcon } from '@heroicons/react/24/solid';
import { getPostByUserId, findPostById, createPost } from '../services/postService.ts';
import type { PostType } from '../types/PostType.ts';
import CreatePostModal from '../components/modals/createPostModal.tsx';
import Post from "../components/postComponent";
import DetailsPostModal from "../components/modals/detailsPostModal"
import ResponsePostModal from "../components/modals/responsePostModal";
import { useGetAllPost } from '../hooks/useGetAllPost.ts';
import type { FieldProps } from '../types/FieldProps.ts';
import FormComponent from "../components/formComponent.tsx";


const Posts = () => {
    useCheckValidateJWT();
    useCheckIfFirstLogin();
    const accessToken: string | null = localStorage.getItem('accessToken');
    const { posts, refetch } = useGetAllPost();

    const [responseProfilInfosRegister, setresponseProfilInfosRegister] = useState<profilInfos>();
    const [showAbonnes, setAbonnes] = useState(false); // toggle entre flux/abonnes
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isModalOpen2, setIsModalOpen2] = useState(false);
    const [selectedPost, setSelectedPost] = useState<PostType | null>(null);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [isResponseModalOpen, setIsResponseModalOpen] = useState(false);
    const [formDataResponse, setFormDataResponse] = useState<{ [key: string]: string }>({});
    const [responsePostRegister, setResponsePostRegister] = useState<PostType[]>([]);

    const [likedPosts, setLikedPosts] = useState<{ [key: string]: boolean }>({});

    const toggleLike = (postId: string) => {
        setLikedPosts((prev) => ({
            ...prev,
            [postId]: !prev[postId],
        }));
    };

    const backChange = async() => {
        if(selectedPost){
            if(!accessToken) return;
            setSelectedPost(await findPostById(accessToken, selectedPost?.id_parent))
        }else{
            setIsDetailsModalOpen(false);
        }
    };

    const fetchData = async () => {
        try {
            const response = await getProfilInfos();
            setresponseProfilInfosRegister(response);

            const responsePost = await getPostByUserId();
            setResponsePostRegister(responsePost);
        } catch (error) {
            console.error("Erreur lors de l'enregistrement :", error);
        }
    };

    const openDetailsModal = (e: React.MouseEvent<HTMLElement>, post: PostType) => {  
        e.stopPropagation();
        setSelectedPost(post);
        setIsDetailsModalOpen(true);
    };

    const openResponseModal = () => {
        setIsDetailsModalOpen(false); 
        setIsResponseModalOpen(true); 
    };
    

    const [formData, setFormData] = useState<{ [key: string]: string }>({});
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value })); // On copie tout l'éat précédent et on modifier la clef
    };

    const handleSubmit = async(e: React.FormEvent) => {
        try{
            e.preventDefault();
            if(!accessToken) return;
            await createPost(null, formData.content, accessToken);
            await refetch();
            
           
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        catch(error: any){
            console.log(error)
            if(error.response) alert(error.response.data.error);
        }
        setFormData({});
    };

    const handleChangeResponsePost = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormDataResponse(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmitResponsePost = async(e: React.FormEvent) => {
        try{
            e.preventDefault();
            const accessToken: string | null = localStorage.getItem('accessToken');
            if(!accessToken) return;
            if(selectedPost){
                await createPost(selectedPost._id, formDataResponse.content, accessToken);
                await refetch();
                setIsResponseModalOpen(false); 
                setIsDetailsModalOpen(true); 
            }
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        catch(error: any){
            console.log(error)
            if(error.response) alert(error.response.data.error);
        }
        setFormDataResponse({});
    };

    const handleFormSubmit = () => {
        setIsModalOpen2(false); // Fermer le modal
        fetchData().catch((error) => {
            console.error(error);
        });
    };

    const fields: FieldProps[] = [
        { name: "content", label: "Content", type: "text", required: true, placeholder: "content", value: formData["content"] || "", onChange: handleChange }
    ];     

    return (
        <div id="postContainer">
            <div id="formPost">
                <FormComponent showTitle={false} title="Post" formData={formData} fields={fields} onChange={handleChange} onSubmit={handleSubmit} />
            </div>
            <div id="listPost">
                {posts.map((post) => (
                    <div key={post._id} className="card">
                    <span>{post.content}</span>
                    </div>
                ))}
            </div>
            {selectedPost && (
                <DetailsPostModal
                    isOpen={isDetailsModalOpen}
                    onClose={() => setIsDetailsModalOpen(false)}
                    postType={selectedPost}
                    onOpenResponseModal={openResponseModal}
                    setSelectedPost={setSelectedPost}
                    backChange={backChange}
                />
            )}

            {selectedPost && (
                <ResponsePostModal
                    isOpen={isResponseModalOpen}
                    onClose={() => setIsResponseModalOpen(false)}
                    postType={selectedPost}
                    formData={formDataResponse}
                    handleChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChangeResponsePost(e)}
                    handleSubmit={(e: React.FormEvent) => handleSubmitResponsePost(e)}
                />
            )}
        </div>
    );
};

export default Posts;
