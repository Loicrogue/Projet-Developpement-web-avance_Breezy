import { findAllPostApi, createPostApi, getPostByUserIdApi, searchTagsApi } from "../api/postAPI";

export async function findAllPost() {
    const response = await findAllPostApi();
    return response.data;
}

export async function createPost(content: string) {
    const response = await createPostApi(content);
    return response;
}

export async function getPostByUserId(id=-1) {
    console.log(".....");
    const response = await getPostByUserIdApi(id);
    return response.data;
}

export async function searchTags(query : string) {
    const response = await searchTagsApi(query);
    return response.data;
}
