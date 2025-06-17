import { findAllPostApi, createPostApi, findAllChildrenPostApi, findPostByIdApi } from "../api/postAPI";

export async function findAllPost() {
    const response = await findAllPostApi();
    return response.data;
}

export async function findAllChildrenPost(id_user: string) {
    const response = await findAllChildrenPostApi(id_user);
    return response.data;
}

export async function createPost(id_parent: string | null, content: string, accessToken: string) {
    const response = await createPostApi(id_parent, content, accessToken);
    return response;
}

export async function findPostById(id_user: string) {
    const response = await findPostByIdApi(id_user);
    return response.data;
}
