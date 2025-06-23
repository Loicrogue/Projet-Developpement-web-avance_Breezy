import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';
import type { PostType } from '../../types/PostType';
import Post from '../postComponent';
import { useGetAllChildrenPost } from '../../hooks/useGetAllChildrenPost';
import { ArrowUturnLeftIcon } from '@heroicons/react/24/solid';
import ModalComponent from '../ModalComponent'; // Assure-toi que le chemin est bon
import ThreadComponent from '../threadComponent';

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    postType: PostType;
    onOpenResponseModal: () => void;
    setSelectedPost: Dispatch<SetStateAction<PostType | null>>;
    backChange: () => void;
};

function DetailsPostModal({ isOpen, postType, onOpenResponseModal, setSelectedPost, backChange }: ModalProps) {
    const { posts, fetchPosts } = useGetAllChildrenPost();

    // État pour gérer l'image fullscreen sélectionnée
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const openImageModal = (imageUrl: string) => {
        setSelectedImage(imageUrl);
    };

    const closeImageModal = () => {
        setSelectedImage(null);
    };

    useEffect(() => {
        if (isOpen && postType?._id) {
            fetchPosts(postType._id).then();
        }
    }, [isOpen, postType?._id]);

    if (!isOpen) return null;

    return (
        <div>
            {postType.id_parent && (
                <div className="absolute top-2 left-2 ms-10 text-gray-500 hover:text-black">
                    <button onClick={backChange}>
                        <ArrowUturnLeftIcon className="size-8 border-2 rounded-full border-green-breezy cursor-pointer text-green-breezy hover:bg-green-breezy hover:text-child-container-breezy bg-child-container-breezy transition duration-300" />
                    </button>
                </div>
            )}

            <Post
                key={postType._id}
                _id={postType._id}
                id_parent={postType.id_parent}
                id_user={postType.id_user}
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
                onClick={() => {}}
                onImageClick={openImageModal}
                onOpenResponseModal={onOpenResponseModal}
            />

            <div id="listPostResponse" className="mt-4">
                {posts
                    .filter((post) => post.id_parent === postType._id)
                    .map((post) => (
                        <ThreadComponent key={post._id} post={post} allPosts={posts} setSelectedPost={setSelectedPost} onOpenResponseModal={onOpenResponseModal} openImageModal={openImageModal} />
                    ))}
            </div>

            {/* Modale image fullscreen avec ModalComponent comme dans Home */}
            {selectedImage && (
                <ModalComponent isOpen={!!selectedImage} height="auto" width="50%" onClose={closeImageModal}>
                    <div className="flex justify-center items-center w-full h-full">
                        <img src={selectedImage} alt="media-fullscreen" className="max-w-full max-h-[90vh] rounded-xl" />
                    </div>
                </ModalComponent>
            )}
        </div>
    );
}

export default DetailsPostModal;
