import Post from './postComponent.tsx';
import type { PostsListProps } from '../types/PostsList.ts';

export default function PostsList({ posts, filterCondition, onOpenDetails, onImageClick, onOpenResponse }: PostsListProps) {
    return (
        <>
            {posts
                .filter((post) => filterCondition === undefined || post.isPublished !== filterCondition)
                .map((post) => (
                    <Post key={post._id} {...post} onClick={(e) => onOpenDetails(e, post)} onImageClick={onImageClick} onOpenResponse={() => onOpenResponse(post)} />
                ))}
        </>
    );
}
