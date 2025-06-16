import { useCheckValidateJWT } from "../hooks/useCheckValidateJWT";
import { useCheckIfFirstLogin } from "../hooks/useCheckIfFirstLogin";
import React, { useState, useEffect } from "react";
import { getProfilInfos } from "../services/profilService";
import { getPostByUserId } from "../services/postService";
import { useNavigate } from "react-router-dom";
import type { profilInfos } from "../types/ProfilType";
import type { Post } from "../types/PostType";
import UpdateProfilInfos from "../components/modals/updateProfilInfos";
import {SearchBar} from "../components/searchBar";

const Profil = () => {
  const navigate = useNavigate();
  useCheckValidateJWT();

  const [responseProfilInfosRegister, setresponseProfilInfosRegister] = useState<profilInfos>();
  const [responsePostRegister, setResponsePostRegister] = useState<Post[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [showBrouillon, setShowBrouillon] = useState(false); // toggle entre brouillon/publication


  const fetchData = async () => {
      try {
        const response = await getProfilInfos();
        setresponseProfilInfosRegister(response);

        const responsePost = await getPostByUserId();
        setResponsePostRegister(responsePost);
      } catch (error) {
        console.error("Erreur lors de l'enregistrement :", error);
        //setresponseProfilInfosRegister("Erreur lors de l'enregistrement");
      }
    };

  const handleFormSubmit = () => {
    setShowModal(false); // Fermer le modal
    fetchData();
  };
  
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <div>Pseudo : {responseProfilInfosRegister?.pseudo}</div>
      <div>at : {responseProfilInfosRegister?.at}</div>
      <div>Bio : {responseProfilInfosRegister?.bio}</div>
      <div>pp : {responseProfilInfosRegister?.pp}</div>
      <div>nbFollower : {responseProfilInfosRegister?.nbFollower}</div>
      <div>nbSubcriber : {responseProfilInfosRegister?.nbSubcriber}</div>
       <button onClick={() => setShowModal(true)}>Modifier le profil</button>
       {showModal && responseProfilInfosRegister && (
        <div>
          <UpdateProfilInfos actualProfilInfos={responseProfilInfosRegister} onClose={handleFormSubmit} />
        </div>
      )}
      <div><SearchBar></SearchBar></div>
      <button onClick={() => setShowBrouillon(false)}>Voir les publications</button>
      <button onClick={() => setShowBrouillon(true)}>Voir les brouillons</button>
      <div id="listPost">
        {responsePostRegister
          .filter((post) => post.isPublished !== showBrouillon) // filtre en fonction de l'état
          .map((post) => (
            <div key={post._id} className="card">
              <span>{post.content}</span>
            </div>
          ))}
      </div>
    </>
  );
};

export default Profil;