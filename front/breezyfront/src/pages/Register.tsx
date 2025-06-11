import React, { useState } from 'react';
import FormComponent from '../components/formComponent';
import type { FieldProps } from '../types/FieldProps';
import { register } from '../services/authService';
import { useNavigate } from 'react-router-dom';
import ParametersComponent from '../components/parametersComponent';
import LogoComponent from '../components/logoComponent';

const Register = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState<{ [key: string]: string }>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value })); // On copie tout l'éat précédent et on modifier la clef
    };

    const handleSubmit = async (e: React.FormEvent) => {
        try {
            e.preventDefault();
            const responseRegister = await register(formData.mail, formData.password);
            if (responseRegister.status === 200) {
                localStorage.setItem('accessToken', responseRegister.data.accessToken);
                localStorage.setItem('refreshToken', responseRegister.data.refreshToken);
                navigate('/');
            }
        } catch (error: any) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            alert(error.response.data.error);
        }
    };

    const fields: FieldProps[] = [
        {
            name: 'mail',
            label: 'Adresse mail',
            type: 'email',
            required: true,
            placeholder: 'exemple@mail.com',
            value: '',
            onChange: handleChange,
        },
        {
            name: 'password',
            label: 'Mot de passe',
            type: 'password',
            required: true,
            placeholder: '******',
            value: '',
            onChange: handleChange,
        },
    ];

    return (
        <div className="fixed inset-0 bg-background-breezy overflow-auto">
            <div className="fixed inset-0 bg-container-breezy shadow-xl rounded-xl m-5">
                <LogoComponent />
                <ParametersComponent />
                <div className="fixed inset-0 bg-child-container-breezy shadow-xl rounded-xl m-45 mx-100">
                    <div className="flex h-full">
                        <div className="w-3/5">
                            <div className="h-100 flex flex-col items-center justify-center">
                                <span className="font-bold text-3xl mb-10">Créer un compte</span>
                                <FormComponent title="Créer un compte" showTitle={false} formData={formData} fields={fields} onChange={handleChange} onSubmit={handleSubmit} />
                            </div>
                        </div>
                        <div className="w-2/5 bg-green-breezy rounded-tr-xl rounded-br-xl">
                            <div className="h-100 flex flex-col items-center justify-center">
                                <span className="text-white text-3xl font-bold select-none">Bienvenue</span>
                                <form action="http://localhost:5173/login">
                                    <button
                                        className="text-white mt-10 px-5 border-2 font-bold border-white rounded-lg hover:bg-white hover:text-green-breezy transition duration-300 cursor-pointer"
                                        type="submit"
                                    >
                                        Se connecter
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
