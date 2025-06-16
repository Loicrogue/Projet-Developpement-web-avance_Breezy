import { findAllPostApi, createPostApi, getPostByUserIdApi } from "../api/postAPI";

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