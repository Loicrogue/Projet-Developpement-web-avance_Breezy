import { useEffect, useState } from "react";
import type { profilInfos } from "../types/ProfilType";
import { getProfilInfos } from "../services/profilService";

export function useGetDataProfile() {

    const [responseProfilInfosRegister, setresponseProfilInfosRegister] = useState<profilInfos>();


    const fetchData = async () => {
        try {
            const response = await getProfilInfos();
            setresponseProfilInfosRegister(response);
        } catch (error) {
            console.error("Erreur lors de l'enregistrement :", error);
        }
    };
    
    useEffect(() => {
        fetchData().catch((error) => {
            console.error(error);
        });
    }, []);
  return { responseProfilInfosRegister, refetchDataProfile: fetchData }; 
}
