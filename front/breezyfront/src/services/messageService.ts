import { addMessageApi, getMessagesApi } from "../api/messageAPI";


export async function addMessage( id_conv : string, content: string, image: File | null ) {
    const response = await addMessageApi(id_conv, content, image);
    return response.data;
}

export async function getMessages( id_conv : string ) {
    const response = await getMessagesApi(id_conv);
    console.log(response.data);
    return response.data;
}
