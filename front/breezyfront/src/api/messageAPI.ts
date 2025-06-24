import type { ConvType, messageType } from "../types/MessageType";
import client from "../utils/client";


export const addMessageApi = ( id_conv : string, content: string, image: File | null ) => { 

    const formData = new FormData();
    formData.append('id_conversation', id_conv);
    formData.append('content', content);
    if (image) {
        formData.append('file', image);
    }

    return client.post<messageType>('message/addMessage', formData, {
        headers: {
        Authorization: 'Bearer ' + localStorage.getItem("accessToken"),
        }
    });
};

export const getMessagesApi = ( id_conv : string ) => client.get<messageType>('message/getMessages', {
    params : { id_conv: id_conv},
    headers: {
    Authorization: 'Bearer ' + localStorage.getItem("accessToken"),
    }
});

