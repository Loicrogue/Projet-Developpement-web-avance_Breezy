import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';
import type { PostType } from '../../types/PostType';
import Post from '../postComponent';
import { useGetAllChildrenPost } from '../../hooks/useGetAllChildrenPost';
import { ArrowUturnLeftIcon } from '@heroicons/react/24/solid';
import ModalComponent from '../ModalComponent'; // Assure-toi que le chemin est bon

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
            <div className="absolute top-2 left-2 ms-10 text-gray-500 hover:text-black">
                <button onClick={backChange}>
                    <ArrowUturnLeftIcon className="size-8 border-2 rounded-full border-green-breezy cursor-pointer text-green-breezy hover:bg-green-breezy hover:text-child-container-breezy bg-child-container-breezy transition duration-300" />
                </button>
            </div>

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

            <div id="listPostResponse">
                {posts.map((post: PostType) => (
                    <div key={post._id} className="mb-4">
                        <Post
                            _id={post._id}
                            id_parent={post.id_parent}
                            id_user={post.id_user}
                            content={post.content}
                            tags={post.tags}
                            mentions={post.mentions}
                            nbLike={post.nbLike}
                            datePost={post.datePost}
                            dateLastModif={post.dateLastModif}
                            isPublished={post.isPublished}
                            creator={post.creator}
                            medias={post.medias}
                            reports={post.reports}
                            onClick={() => {
                                setSelectedPost(post);
                            }}
                            onImageClick={openImageModal}
                            onOpenResponseModal={() => {
                                setSelectedPost(post);
                                onOpenResponseModal();
                            }}
                        />
                    </div>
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
