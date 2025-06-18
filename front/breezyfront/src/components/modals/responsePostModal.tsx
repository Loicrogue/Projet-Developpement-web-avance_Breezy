import React from "react";
import type { PostType } from '../../types/PostType';
import Post from "../postComponent";
import type { FieldProps } from "../../types/FieldProps";
import FormComponent from "../formComponent";

type FormData = { [key: string]: string };

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    postType: PostType;
    formData: FormData
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;  
    handleSubmit: (e: React.FormEvent) => void;                 
};

function ResponsePostModal({isOpen, onClose, postType, formData, handleChange, handleSubmit }: ModalProps) {
    if (!isOpen) return null;

    const fields: FieldProps[] = [
        { name: "content", label: "Content", type: "text", required: true, placeholder: "content", value: formData["content"] || "", onChange: handleChange }
    ];  

    return (
        <div className="modal-backdrop">
            <div className="modal-content">
                <Post key={postType._id} _id={postType._id} id_parent={postType.id_parent} id_user={postType.id_user} content={postType.content} tags={postType.tags} mentions={postType.mentions} nbLike={postType.nbLike} datePost={postType.datePost} dateLastModif={postType.dateLastModif} isPublished={postType.isPublished} creator={postType.creator} medias={postType.medias} reports={postType.reports} onClick={()=>{}} />
                
                <div id="formPost">
                    <FormComponent showTitle={false} title="Post" formData={formData} fields={fields} onChange={handleChange} onSubmit={handleSubmit} />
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


