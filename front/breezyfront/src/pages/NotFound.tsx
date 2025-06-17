// @ts-expect-error react
import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

function NotFound() {
    const navigate = useNavigate();
    const { t } = useTranslation();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
            <h1 className="text-4xl font-bold mb-4">{t('pages.notFound.title')}</h1>
            <p className="text-lg mb-8">{t('pages.notFound.message')}</p>
            <button
                className="px-6 py-2 bg-green-breezy text-white rounded hover:bg-green-700 transition"
                onClick={() => navigate("/")}
            >
                {t('pages.notFound.backButton')}
            </button>
        </div>
    );
}

export default NotFound;