import {saveUserInfosApi} from "../api/userAPI";

export async function saveUserInfos(formData : {[key: string]: string }) {
    const response = await saveUserInfosApi(formData);
    return response;
}