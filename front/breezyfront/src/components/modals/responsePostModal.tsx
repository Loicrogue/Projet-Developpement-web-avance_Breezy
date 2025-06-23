import React from "react";
import type { PostType } from '../../types/PostType';
import Post from "../postComponent";
import type { FieldProps } from "../../types/FieldProps";
import FormComponent from "../formComponent";
import type { FormDataPost } from "../../types/FormDataPost";
import { useDecodeToken } from "../../hooks/useGetDecodeToken";
import type { UserType } from "../../types/UserType";
import type { LinkedUser } from "../../types/LinkedUserType";

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    postType: PostType;
    formData: FormDataPost;
    isSub: boolean;
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;  
    handleSubmit: (e: React.FormEvent) => void;      
    handleChangeImg: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;     
    handleSubscribe: (e: React.MouseEvent<HTMLButtonElement>, connectedUser: UserType | undefined, creator: LinkedUser) => void;
};

function ResponsePostModal({isOpen, onClose, postType, formData, isSub, handleChange, handleSubmit, handleChangeImg, handleSubscribe}: ModalProps) {
    if (!isOpen) return null;

    const { connectedUser } = useDecodeToken();

    const fields: FieldProps[] = [
        { name: "content", label: "Content", type: "text", required: true, placeholder: "content", value: formData["content"] || "", onChange: handleChange },
        { name: 'image', label: 'image', type: 'file', required: false, placeholder: 'image', value: '', onChange: handleChangeImg},
    ];  

    return (
        <div className="modal-backdrop">
            <div className="modal-content">
                <Post 
                    key={postType._id} 
                    _id={postType._id} 
                    id_parent={postType.id_parent} 
                    id_authentication={postType.id_authentication} 
                    content={postType.content} 
                    tags={postType.tags} 
                    mentions={postType.mentions} 
                    nbLike={postType.nbLike} 
                    datePost={postType.datePost} 
                    dateLastModif={postType.dateLastModif} 
                    isPublished={postType.isPublished} 
                    creator={postType.creator} 
                    medias={postType.medias} 
                    reports={postType.reports}
                    connectedUser={connectedUser} 
                    isSub={isSub}
                    onClick={()=>{}} 
                    handleSubscribe={(e: React.MouseEvent<HTMLButtonElement>)=>{handleSubscribe(e, connectedUser, postType.creator)}}
                />
                <div id="formPost">
                    <FormComponent showTitle={false} title="Post" formData={formData} fields={fields} onChange={handleChange} onChangeImg={handleChangeImg} onSubmit={handleSubmit} />
                </div>
                <div id="buttons">
                    <div id="buttonClose">
                        <button onClick={onClose}>close</button>
                    </div>
                </div>  
            </div>
        </div>
    );
}

export default ResponsePostModal


