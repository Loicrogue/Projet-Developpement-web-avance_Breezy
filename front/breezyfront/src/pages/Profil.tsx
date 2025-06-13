import { useCheckValidateJWT } from "../hooks/useCheckValidateJWT";
import React, { useState, useEffect } from "react";
import { getProfilInfos } from "../services/profilService";
import { useNavigate } from "react-router-dom";
import type { getProfilInfosResponse } from "../api/profilApi";

const Profil = () => {
  const navigate = useNavigate();
  useCheckValidateJWT()

  const [responseRegister, setResponseRegister] = useState<getProfilInfosResponse>();
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getProfilInfos();
        setResponseRegister(response);
      } catch (error) {
        console.error("Erreur lors de l'enregistrement :", error);
        //setResponseRegister("Erreur lors de l'enregistrement");
      }
    };
    fetchData();
  }, []);

  return (
    <>
      test recup infos profil :
      <div>{responseRegister ? JSON.stringify(responseRegister) : "Chargement..."}</div>
    </>
  );
};

export default Profil;
