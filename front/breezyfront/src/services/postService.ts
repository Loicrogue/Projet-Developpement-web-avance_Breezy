import { findAllPostApi, createPostApi } from "../api/postAPI";

export async function findAllPost() {
    const response = await findAllPostApi();
    return response.data;
}

export async function createPost(content: string) {
    const response = await createPostApi(content);
    return response;
}
