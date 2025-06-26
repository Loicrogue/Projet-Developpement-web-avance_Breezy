import React, { useEffect } from 'react';
import type { PostType } from '../../types/PostType';
import Post from '../postComponent';
import type { FieldProps } from '../../types/FieldProps';
import FormComponent from '../formComponent';
import type { FormDataEdit, FormDataPost } from '../../types/FormDataPost';
import { useDecodeToken } from "../../hooks/useGetDecodeToken";
import type { UserType } from "../../types/UserType";
import type { LinkedUser } from "../../types/LinkedUserType";
import type { SearchResultFill } from "../../types/SearchType";
import { useTranslation } from 'react-i18next';

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    postType: PostType;
    formData: FormDataPost | FormDataEdit;
    isSub: boolean;
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;  
    handleSubmit: (e: React.FormEvent) => void;      
    handleChangeImg: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;     
    handleSubscribe: (e: React.MouseEvent<HTMLButtonElement>, connectedUser: UserType | undefined, creator: LinkedUser) => void;
    isTagOrUserTrigger : boolean;
    searchResults : SearchResultFill[];
    fillPreviewResponse: (nameEntry : string, start :number, end :number, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void; 
};

function EditPostModal({isOpen, onClose, postType, formData, isSub, handleChange, handleSubmit, handleChangeImg, isTagOrUserTrigger, searchResults , fillPreviewResponse, handleSubscribe}: ModalProps) {
    if (!isOpen) return null;

    const { connectedUser } = useDecodeToken();
    const {t} = useTranslation();

    const fields: FieldProps[] = [
        {
            name: 'content',
            label: t('pages.home.responsePostModal.content'),
            type: 'textarea',
            required: true,
            placeholder: t('pages.home.responsePostModal.contentPlaceHolder'),
            value: postType.content,
            onChange: handleChange,
        },
        {
            name: 'image',
            label: t('pages.home.responsePostModal.media'),
            type: 'file',
            required: false,
            placeholder: t('pages.home.responsePostModal.addMediaButton'),
            value: postType.medias[0]?.pathMedia,
            onChange: handleChangeImg,
        },
    ];
    
    return (
        <>
            <div id="formPost">
                <FormComponent showTitle={false} title={t('pages.home.responsePostModal.publishButton')} formData={formData} fields={fields} onChange={handleChange} onChangeImg={handleChangeImg} onSubmit={handleSubmit} />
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
        </>
    );
}

export default EditPostModal;