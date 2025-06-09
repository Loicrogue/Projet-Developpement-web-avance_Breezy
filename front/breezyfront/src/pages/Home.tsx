// @ts-expect-error react
import React from "react";
import { useCheckValidateJWT } from "../hooks/useCheckValidateJWT";

const Home = () => {

  useCheckValidateJWT()
  return (
    <div>
      <h1>Si je vois ce message, alors je peux putain arreter de bosser</h1>
    </div>
  );
};

export default Home;
