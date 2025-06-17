import { useCheckValidateJWT } from '../hooks/useCheckValidateJWT';
import { useCheckIfFirstLogin } from '../hooks/useCheckIfFirstLogin';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();
    useCheckValidateJWT();
    useCheckIfFirstLogin();

    return (
        <>
            Home vers page profil :<button onClick={() => navigate('/profil')}>Vers Profil</button>
            <div></div>
        </>
    );
};

export default Home;
