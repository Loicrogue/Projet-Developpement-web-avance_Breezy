// AnimatedRoutes.tsx
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Register from './pages/Register';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import UserForm from './pages/UserForm';
import Profil from './pages/Profil';
import Home from './pages/Home.tsx';
import Messages from "./pages/Messages.tsx";
import NotificationP from "./pages/Notification.tsx"
import React from 'react';

function AnimatedRoutes() {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Home />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/profil-register" element={<UserForm />} />
                <Route path="/profil" element={<Profil />} />
                <Route path="/messages" element={<Messages />} />
                <Route path="/notifications" element={<NotificationP />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </AnimatePresence>
    );
}

export default AnimatedRoutes;
