import type { PostType } from '../types/PostType';
import type { SearchResultTags } from '../types/SearchType';
import type { UserType } from '../types/UserType';
import client from '../utils/client';

export const findAllPostApi = (accessToken: string) =>
    client.get<PostType[]>('post/findAllPost', {
        headers: {
            Authorization: 'Bearer ' + accessToken,
            'Content-Type': 'application/json',
        },
    });

export const getPostByUserIdApi = (id: number) =>
    client.get<PostType[]>('post/getPostByUserId', {
        params: { id: id },
        headers: {
            Authorization: 'Bearer ' + localStorage.getItem('accessToken'),
            'Content-Type': 'application/json',
        },
    });

export const findAllChildrenPostApi = (accessToken: string, id_authentication: string) => {
    return client.get<PostType[]>(`post/findAllChildrenPost`, {
        params: {
            id_parent: id_authentication,
        },
        headers: {
            Authorization: 'Bearer ' + accessToken,
            'Content-Type': 'application/json',
        },
    });
};

export const createPostApi = (id_parent: string | null, content: string, image: File | null, accessToken: string) => {
    const formData = new FormData();
    formData.append('id_parent', id_parent ?? '');
    formData.append('content', content);
    if (image) {
        formData.append('file', image);
    }

    return client.post('post/createPost', formData, {
        headers: {
            Authorization: 'Bearer ' + accessToken,
        },
    });
};

export const editPostApi = (id_parent: string | null, content: string, isOldImage: boolean, image: File | null, id: string | null, accessToken: string) => {
    const formData = new FormData();
    formData.append('id_parent', id_parent ?? '');
    if (id) formData.append('id', id);
    formData.append('content', content);
    if (image) {
        formData.append('file', image);
    } else {
        if (isOldImage) formData.append('isOldImage', 'true');
    }
    return client.put('post/editPost', formData, {
        headers: {
            Authorization: 'Bearer ' + accessToken,
        },
    });
};

export const searchTagsApi = (query: string) =>
    client.get<SearchResultTags>('post/searchTags', {
        params: { query: query },
        headers: {
            Authorization: 'Bearer ' + localStorage.getItem('accessToken'),
            'Content-Type': 'application/json',
        },
    });

export const findPostByIdApi = (accessToken: string, id_authentication: string) => {
    return client.get<PostType>(`post/findPostById`, {
        params: {
            _id: id_authentication,
        },
        headers: {
            Authorization: 'Bearer ' + accessToken,
            'Content-Type': 'application/json',
        },
    });
};

export const getPaginatedPostsApi = (limit: number, before?: string | null, lastId?: string | null) => {
    return client.get<PostType[]>('post/getPaginatedPosts', {
        params: { limit, before, lastId },
        headers: {
            Authorization: 'Bearer ' + localStorage.getItem('accessToken'),
            'Content-Type': 'application/json',
        },
    });
};

export const getPaginatedPostsByUserApi = (id_authentication: number, limit: number, before?: string | null, lastId?: string | null) => {
    return client.get<PostType[]>('post/getPaginatedPostsByUser', {
        params: { id_authentication, limit, before, lastId },
        headers: {
            Authorization: 'Bearer ' + localStorage.getItem('accessToken'),
            'Content-Type': 'application/json',
        },
    });
};

export const likePostApi = (postId: string, userId: string, increment: boolean, at: string, pseudo: string, profilPicture: string) => {
    return client.post(
        'post/likePost',
        {
            postId,
            userId,
            increment,
            pseudo,
            at,
            profilPicture,
        },
        {
            headers: {
                Authorization: 'Bearer ' + localStorage.getItem('accessToken'),
                'Content-Type': 'application/json',
            },
        },
    );
};

type LikeStatusResponse = {
    liked: boolean;
};

export const getLikeStatusApi = (postId: string, userId: string) => {
    return client.get<LikeStatusResponse>('post/likeStatus', {
        params: { postId, userId },
        headers: {
            Authorization: 'Bearer ' + localStorage.getItem('accessToken'),
            'Content-Type': 'application/json',
        },
    });
};

export const getPaginatedPostsSubscribeApi = (listSubscribers: UserType[], limit: number, before?: string | null, lastId?: string | null) => {
    const jsonArray = JSON.stringify(listSubscribers);
    return client.get<PostType[]>('post/getPaginatedPostsSubscribe', {
        params: { limit, before, lastId, jsonArray },
        headers: {
            Authorization: 'Bearer ' + localStorage.getItem('accessToken'),
            'Content-Type': 'application/json',
        },
    });
};

export const getPaginatedPostsByTagsApi = (tags: string | string[], limit: number, before?: string | null, lastId?: string | null) => {
    return client.get<PostType[]>('post/getPaginatedPostsByTags', {
        params: { tags, limit, before, lastId },
        headers: {
            Authorization: 'Bearer ' + localStorage.getItem('accessToken'),
            'Content-Type': 'application/json',
        },
    });
};
