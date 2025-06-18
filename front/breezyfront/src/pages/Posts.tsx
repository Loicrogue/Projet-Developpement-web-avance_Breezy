import React, { useState } from "react";
import { useCheckValidateJWT } from "../hooks/useCheckValidateJWT";
import { useGetAllPost } from "../hooks/useGetAllPost";
import type { FieldProps } from "../types/FieldProps";
import FormComponent from "../components/formComponent";
import { createPost, findPostById } from "../services/postService";
import { useCheckIfFirstLogin } from "../hooks/useCheckIfFirstLogin";
import Post from "../components/postComponent";
import type { PostType } from "../types/PostType";
import DetailsPostModal from "../components/modals/detailsPostModal"
import ResponsePostModal from "../components/modals/responsePostModal";

const Posts = () => {
    useCheckValidateJWT()
    useCheckIfFirstLogin();
    const accessToken: string | null = localStorage.getItem('accessToken');
    const { posts, refetch } = useGetAllPost();

    const [selectedPost, setSelectedPost] = useState<PostType | null>(null);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [isResponseModalOpen, setIsResponseModalOpen] = useState(false);
    const [formDataResponse, setFormDataResponse] = useState<{ [key: string]: string }>({});
    const [formData, setFormData] = useState<{ [key: string]: string }>({});
    
    const backChange = async() => {
        if(selectedPost){
            if(!accessToken) return;
            setSelectedPost(await findPostById(accessToken, selectedPost?.id_parent))
        }else{
            setIsDetailsModalOpen(false);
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

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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

    const fields: FieldProps[] = [
        { name: "content", label: "Content", type: "text", required: true, placeholder: "content", value: formData["content"] || "", onChange: handleChange }
    ];    

    return (
    <>
        <div id="postContainer">
            <div id="formPost">
                <FormComponent showTitle={false} title="Post" formData={formData} fields={fields} onChange={handleChange} onSubmit={handleSubmit} />
            </div>
            <div id="listPost">
                {posts.map((post: PostType) => (
                    <Post key={post._id} _id={post._id} id_parent={post.id_parent} id_user={post.id_user} content={post.content} tags={post.tags} mentions={post.mentions} nbLike={post.nbLike} datePost={post.datePost} dateLastModif={post.dateLastModif} isPublished={post.isPublished} creator={post.creator} medias={post.medias} reports={post.reports} onClick={(e) => openDetailsModal(e, post)}/>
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
    </>
  );
};

export default Posts;
