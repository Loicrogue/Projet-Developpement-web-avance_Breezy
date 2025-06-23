import type { PostsListProps } from '../types/PostsList';
import Post from './postComponent';

export default function PostsList({ posts, filterCondition, onOpenDetails, onImageClick }: PostsListProps) {
    return (
        <>
            {posts
                .filter((post) => post.isPublished !== filterCondition)
                .map((post) => (
                    <Post key={post._id} {...post} onClick={(e) => onOpenDetails(e, post)} onImageClick={onImageClick} />
                ))}
        </>
    );
}
