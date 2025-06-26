import {
    findAllPostApi,
    createPostApi,
    findAllChildrenPostApi,
    findPostByIdApi,
    getPostByUserIdApi,
    searchTagsApi,
    getPaginatedPostsApi,
    getPaginatedPostsByUserApi,
    getPaginatedPostsSubscribeApi,
    likePostApi,
    getLikeStatusApi,
    editPostApi,
    getPaginatedPostsByTagsApi,
} from '../api/postAPI';
import type { UserType } from '../types/UserType';

export async function findAllPost(accessToken: string) {
    const response = await findAllPostApi(accessToken);
    return response.data;
}

export async function findAllChildrenPost(accessToken: string, id_authentication: string) {
    const response = await findAllChildrenPostApi(accessToken, id_authentication);
    return response.data;
}

export async function createPost(id_parent: string | null, content: string, image: File | null, accessToken: string) {
    const response = await createPostApi(id_parent, content, image, accessToken);
    return response.data;
}

export async function editPost(id_parent: string | null, content: string, isOldImage: boolean, image: File | null, id: string | null, accessToken: string) {
    const response = await editPostApi(id_parent, content, isOldImage, image, id, accessToken);
    return response.data;
}

export async function findPostById(accessToken: string, id_authentication: string) {
    const response = await findPostByIdApi(accessToken, id_authentication);
    return response.data;
}

export async function getPostByUserId(id = -1) {
    const response = await getPostByUserIdApi(id);
    return response.data;
}

export async function searchTags(query: string) {
    const response = await searchTagsApi(query);
    return response.data;
}

export async function getPaginatedPosts(limit = 20, before: string | null = null, lastId: string | null = null) {
    const response = await getPaginatedPostsApi(limit, before, lastId);
    return response.data;
}

export async function getPaginatedPostsByUser(id_authentication: number, limit = 20, before: string | null = null, lastId: string | null = null) {
    const response = await getPaginatedPostsByUserApi(id_authentication, limit, before, lastId);
    return response.data;
}

export async function likePost(_id: string, userId: string, increment: boolean, at: string, pseudo: string, profilePicture: string) {
    const response = await likePostApi(_id, userId, increment, at, pseudo, profilePicture);
    return response.data;
}

export async function getLikeStatus(postId: string, userId: string): Promise<boolean> {
    const response = await getLikeStatusApi(postId, userId);
    return response.data.liked;
}

export async function getPaginatedPostsSubscribe(listSubscribers: UserType[], limit = 20, before: string | null = null, lastId: string | null = null) {
    const response = await getPaginatedPostsSubscribeApi(listSubscribers, limit, before, lastId);
    return response.data;
}

export async function getPaginatedPostsByTags(tags: string | string[], limit = 20, before: string | null = null, lastId: string | null = null) {
    const response = await getPaginatedPostsByTagsApi(tags, limit, before, lastId);
    return response.data;
}
