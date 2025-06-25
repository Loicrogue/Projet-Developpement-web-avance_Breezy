import { addMessageApi, getMessagesApi } from "../api/messageAPI";


export async function addMessage( id_conv : string, content: string, image: File | null, targetUserId :number) {
    console.log("passe par add")
    const response = await addMessageApi(id_conv, content, image, targetUserId);
    return response.data;
}

export async function getMessages( id_conv : string ) {
    console.log("passe par get")
    const response = await getMessagesApi(id_conv);
    return response.data;
}
