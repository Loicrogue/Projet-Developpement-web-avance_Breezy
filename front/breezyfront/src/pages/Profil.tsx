import { useCheckValidateJWT } from "../hooks/useCheckValidateJWT";
import { useCheckIfFirstLogin } from "../hooks/useCheckIfFirstLogin";
import React, { useState, useEffect } from "react";
import { getProfilInfos } from "../services/profilService";
import { useNavigate } from "react-router-dom";
import type { getProfilInfosResponse } from "../api/profilApi";

const Profil = () => {
  const navigate = useNavigate();
  useCheckValidateJWT();
  useCheckIfFirstLogin();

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
      <div>Pseudo : {responseRegister?.pseudo}</div>
      <div>at : {responseRegister?.at}</div>
      <div>Bio : {responseRegister?.bio}</div>
      <div>pp : {responseRegister?.pp}</div>
      <div>nbFollower : {responseRegister?.nbFollower}</div>
      <div>nbSubcriber : {responseRegister?.nbSubcriber}</div>
      <div><button>modifier le profil</button></div>
    </>
  );
};

export default Profil;
