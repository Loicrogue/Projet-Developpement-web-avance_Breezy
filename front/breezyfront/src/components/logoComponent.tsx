import logo_light from '../assets/logo_light.png';
import logo_dark from '../assets/logo_dark.png';
import React from 'react';

const LogoComponent = () => {
    // Vérifie si la classe 'dark' est présente sur <html>
    const isDark = document.documentElement.classList.contains('dark');
    const logo = isDark ? logo_dark : logo_light;

    return <img src={logo} alt="logo" className="size-30" />;
};

export default LogoComponent;
