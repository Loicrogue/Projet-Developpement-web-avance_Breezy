import { useEffect, useState } from "react";
import type { UserType } from "../types/UserType";
import { getListSubscribers } from "../services/profilService";

export function useGetListSubscriber(id_authentication: number | undefined) {
    const [listSubscribers, setListSubscribers] = useState<UserType[]>();

    const fetchData = async () => {
        try {
            if(id_authentication){
                const response = await getListSubscribers(id_authentication);
                setListSubscribers(response);
            }
               
        } catch (error) {
            console.error("Erreur lors de l'enregistrement :", error);
        }
    };

    useEffect(() => {
        fetchData().catch(console.error);
    }, [id_authentication]);

    return { listSubscribers, refetchListSubscribers: fetchData };
}
