import {saveUserInfosApi} from "../api/userAPI";

export async function saveUserInfos(formData : {[key: string]: string }) {
    console.log("Saving user infos:", formData);
    const response = await saveUserInfosApi(formData);
    return response;
}