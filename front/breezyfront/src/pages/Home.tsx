import { useCheckValidateJWT } from "../hooks/useCheckValidateJWT";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  useCheckValidateJWT()

  return (
    <>
      Home
      vers page profil :
      <button onClick={() => navigate("/profil")}>Vers Profil</button>
      <div></div>
    </>
  );
};

export default Home;
