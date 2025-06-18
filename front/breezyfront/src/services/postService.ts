import { findAllPostApi, createPostApi, findAllChildrenPostApi, findPostByIdApi, getPostByUserIdApi, searchTagsApi } from "../api/postAPI";

export async function findAllPost(accessToken: string) {
    const response = await findAllPostApi(accessToken);
    return response.data;
}

export async function findAllChildrenPost(accessToken: string, id_user: string) {
    const response = await findAllChildrenPostApi(accessToken, id_user);
    return response.data;
}

export async function createPost(id_parent: string | null, content: string, accessToken: string) {
    const response = await createPostApi(id_parent, content, accessToken);
    return response;
}

export async function findPostById(accessToken: string, id_user: string) {
    const response = await findPostByIdApi(accessToken, id_user);
    return response.data;
}

export async function getPostByUserId() {
    const response = await getPostByUserIdApi();
    return response.data;
}

export async function searchTags(query : string) {
    console.log(".....");
    const response = await searchTagsApi(query);
    return response.data;
}