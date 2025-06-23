import Post from './postComponent';
import type { ThreadProps } from '../types/Thread';

function ThreadComponent({ post, allPosts, setSelectedPost, onOpenResponseModal, openImageModal, currentPostId }: ThreadProps & { currentPostId?: string }) {
    const replies = allPosts.filter((p) => p.id_parent === post._id);
    const isCurrent = post._id === currentPostId;

    return (
        <div className={`ml-4 border-l-2 border-gray-300 pl-4 mt-2 ${isCurrent ? 'bg-yellow-100 rounded-md' : ''}`}>
            <Post
                {...post}
                onClick={() => setSelectedPost(post)}
                onOpenResponseModal={() => {
                    setSelectedPost(post);
                    onOpenResponseModal();
                }}
                onImageClick={openImageModal}
            />
            {replies.map((reply) => (
                <ThreadComponent
                    key={reply._id}
                    post={reply}
                    allPosts={allPosts}
                    setSelectedPost={setSelectedPost}
                    onOpenResponseModal={onOpenResponseModal}
                    openImageModal={openImageModal}
                    currentPostId={currentPostId}
                />
            ))}
        </div>
    );
}

export default ThreadComponent;
