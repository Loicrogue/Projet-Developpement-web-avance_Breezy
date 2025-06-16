// @ts-expect-error react
import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LogoComponent from "../components/logoComponent";
import { motion } from 'framer-motion';

function NotFound() {
    const navigate = useNavigate();
    const { t } = useTranslation();

    return (
        <div className="fixed inset-0 bg-background-breezy overflow-auto">
            <div className="absolute inset-0 bg-container-breezy shadow-xl rounded-xl m-5">
                <LogoComponent />
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.3 }}
                    className="absolute top-1/2 left-1/2 w-1/2 h-1/2 -translate-x-1/2 -translate-y-1/2"
                >
                    <div className="flex h-full rounded-xl shadow-xl bg-child-container-breezy overflow-hidden">
                        <div className="w-full flex flex-col items-center justify-center p-8">
                            <span className="font-bold text-3xl mb-10 select-none">{t('pages.notFound.title')}</span>
                            <span className="text-lg mb-8 select-none text-center w-full">{t('pages.notFound.message')}</span>
                            <button
                                className="px-6 py-2 border-2 bg-white text-green-breezy rounded hover:bg-green-breezy hover:text-white transition"
                                onClick={() => navigate("/")}
                            >
                                {t('pages.notFound.backButton')}
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export default NotFound;