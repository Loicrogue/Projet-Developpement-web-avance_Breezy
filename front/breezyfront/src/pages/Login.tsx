import React, { useEffect, useState } from 'react';
import FormComponent from '../components/formComponent';
import type { FieldProps } from '../types/FieldProps';
import { login } from '../services/authService';
import { useNavigate } from 'react-router-dom';
import LogoComponent from '../components/logoComponent';
import ParametersComponent from '../components/parametersComponent';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import ModalComponent from '../components/ModalComponent';
import TraductionComponent from '../components/traductionComponent';
import ThemeComponent from '../components/themeComponent';

const Login = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [formData, setFormData] = useState<{ [key: string]: string }>({});
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value })); // On copie tout l'état précédent et on modifier la clef
    };

    // Focus dès que le composant est monté
    useEffect(() => {
        const mail = document.querySelector('input[name="mail"]') as HTMLTextAreaElement | null;
        mail?.focus();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        try {
            e.preventDefault();
            const responseRegister = await login(formData.mail, formData.password);
            if (responseRegister.status === 200) {
                localStorage.setItem('accessToken', responseRegister.data.accessToken);
                localStorage.setItem('refreshToken', responseRegister.data.refreshToken);

                navigate('/');
            }
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            console.log(error);
            if (error.response) alert(error.response.data.error);
        }
        setFormData({});
    };

    const fields: FieldProps[] = [
        {
            name: 'mail',
            label: t('pages.login.mailAddress'),
            type: 'email',
            required: true,
            placeholder: 'exemple@mail.com',
            value: '',
            onChange: handleChange,
        },
        {
            name: 'password',
            label: t('pages.login.password'),
            type: 'password',
            required: true,
            placeholder: '******',
            value: '',
            onChange: handleChange,
        },
    ];

    return (
        <div className="fixed inset-0 bg-background-breezy overflow-auto">
            <div className="absolute inset-0 bg-container-breezy shadow-xl rounded-xl m-5">
                <LogoComponent />
                <div className="absolute bottom-0 left-0">
                    <ParametersComponent onClick={() => setIsModalOpen(true)} />
                </div>
                <ModalComponent isOpen={isModalOpen} height="auto" width="25%" onClose={() => setIsModalOpen(false)} canScroll={false}>
                    <TraductionComponent />
                    <ThemeComponent />
                </ModalComponent>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.3 }}
                    className="absolute top-1/2 left-1/2 w-1/2 h-1/2 -translate-x-1/2 -translate-y-1/2"
                >
                    <div className="flex h-full rounded-xl shadow-xl bg-child-container-breezy overflow-hidden">
                        <div className="w-full md:w-3/5 flex flex-col items-center justify-center p-8">
                            <span className="font-bold text-breezy text-3xl mb-10 select-none">{t('pages.login.title')}</span>
                            <FormComponent title={t('pages.login.loginButton')} showTitle={false} formData={formData} fields={fields} onChange={handleChange} onSubmit={handleSubmit} />
                        </div>
                        <div className="w-full md:w-2/5 bg-green-breezy rounded-tr-xl rounded-br-xl flex flex-col items-center justify-center p-8">
                            <span className="text-white text-3xl font-bold select-none">{t('pages.login.welcomeTitle')}</span>
                            <form action="/register" className="flex flex-col items-center mt-10">
                                <span className="text-white text-sm italic select-none">{t('pages.login.noAccount')}</span>
                                <button
                                    className="text-white mt-1 px-5 border-2 font-bold border-white rounded-lg hover:bg-white hover:text-green-breezy transition duration-300 cursor-pointer"
                                    type="submit"
                                >
                                    {t('pages.login.createAccountButton')}
                                </button>
                            </form>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
