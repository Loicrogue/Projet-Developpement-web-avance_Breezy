import { findAllPostApi, createPostApi, getPostByUserIdApi, searchTagsApi } from "../api/postAPI";

export async function findAllPost() {
    const response = await findAllPostApi();
    return response.data;
}

export async function createPost(content: string) {
    const response = await createPostApi(content);
    return response;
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