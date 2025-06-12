// @ts-expect-error react
import React from "react";
import { useCheckValidateJWT } from "../hooks/useCheckValidateJWT";
import { useTranslation } from "react-i18next";

const Home = () => {
  const { t, i18n } = useTranslation();

  useCheckValidateJWT();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div>
      <h1>{t('pages.home.leftSideBar.title')}</h1>
      <p><b>Si je vois ce message, alors je peux putain arrêter de bosser</b></p>
      <button onClick={() => changeLanguage('fr')}>Français</button>
      <button onClick={() => changeLanguage('en')}>English</button>
    </div>
  );
};

export default Home;

