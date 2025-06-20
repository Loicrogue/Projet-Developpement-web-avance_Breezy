import React from "react";
import type { PostType } from '../../types/PostType';
import Post from "../postComponent";
import type { FieldProps } from "../../types/FieldProps";
import FormComponent from "../formComponent";
import type { FormDataPost } from "../../types/FormDataPost";
import type { SearchResultFill } from "../../types/SearchType";

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    postType: PostType;
    formData: FormDataPost
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;  
    handleSubmit: (e: React.FormEvent) => void;      
    handleChangeImg: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void; 
    isTagOrUserTrigger : boolean;
    searchResults : SearchResultFill[];
    fillPreviewResponse: (nameEntry : string, start :number, end :number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void; 
};

function ResponsePostModal({isOpen, onClose, postType, formData, handleChange, handleSubmit, handleChangeImg, isTagOrUserTrigger, searchResults , fillPreviewResponse }: ModalProps) {
    if (!isOpen) return null;

    const fields: FieldProps[] = [
        { name: "content", label: "Content", type: "textarea", required: true, placeholder: "content", value: formData["content"] || "", onChange: handleChange },
        { name: 'image', label: 'image', type: 'file', required: false, placeholder: 'image', value: '', onChange: handleChangeImg},
    ];  

    return (
        <div className="modal-backdrop">
            <div className="modal-content">
                <Post key={postType._id} _id={postType._id} id_parent={postType.id_parent} id_user={postType.id_user} content={postType.content} isDetail={false} nbLike={postType.nbLike} datePost={postType.datePost} dateLastModif={postType.dateLastModif} isPublished={postType.isPublished} creator={postType.creator} medias={postType.medias} reports={postType.reports} onClick={()=>{}} />
                
                <div id="formPost">
                    <FormComponent showTitle={false} title="Post" formData={formData} fields={fields} onChange={handleChange} onChangeImg={handleChangeImg} onSubmit={handleSubmit} />
                </div>
                { isTagOrUserTrigger && (
                        <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded shadow-lg max-h-60 overflow-y-auto text-breezy">
                                {searchResults.map((result, index) => (
                                    <li key={`${result.name}-${index}`} onClick={() => fillPreviewResponse(result.name, result.start, result.end, result.inputRef)} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                        {result.name}
                                    </li>
                                ))}
                        </ul>
                    )}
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


