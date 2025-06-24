import { findAllPostApi, createPostApi, findAllChildrenPostApi, findPostByIdApi, getPostByUserIdApi, searchTagsApi, likePostApi } from '../api/postAPI';

export async function findAllPost(accessToken: string) {
    const response = await findAllPostApi(accessToken);
    return response.data;
}

export async function findAllChildrenPost(accessToken: string, id_user: string) {
    const response = await findAllChildrenPostApi(accessToken, id_user);
    return response.data;
}

export async function createPost(id_parent: string | null, content: string, image: File | null, accessToken: string) {
    const response = await createPostApi(id_parent, content, image, accessToken);
    return response;
}

export async function findPostById(accessToken: string, id_user: string) {
    const response = await findPostByIdApi(accessToken, id_user);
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

export async function likePost(_id: string, userId: string, increment: boolean, accessToken: string, at: string, pseudo: string, profilePicture: string) {
    const response = await likePostApi(_id, userId, increment, accessToken, at, pseudo, profilePicture);
    return response.data;
}
