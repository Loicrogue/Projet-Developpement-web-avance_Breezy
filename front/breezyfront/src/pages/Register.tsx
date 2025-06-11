import React, { useState } from "react";
import FormComponent from "../components/formComponent";
import type { FieldProps } from "../types/FieldProps";
import { register } from "../services/authService";
import { useNavigate } from "react-router-dom";


const Register = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState<{ [key: string]: string }>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value })); // On copie tout l'état précédent et on modifier la clef
    };

    const handleSubmit = async(e: React.FormEvent) => {
        try{
            e.preventDefault();
            const responseRegister = await register(formData.mail, formData.password);
            if(responseRegister.status === 200){
                localStorage.setItem("accessToken", responseRegister.data.accessToken);
                localStorage.setItem("refreshToken", responseRegister.data.refreshToken);
                navigate('/');
            }
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        catch(error: any){
            alert(error.response.data.error);
        }
        setFormData({});
    };

  const fields: FieldProps[] = [
  { name: "mail", label: "Email", type: "email", required: true, placeholder: "exemple@mail.com", value: "", onChange: handleChange },
  { name: "password", label: "Password", type: "password", required: true, placeholder: "******", value: "", onChange: handleChange }
];

  return (
    <>
        <FormComponent title="Register" formData={formData} fields={fields} onChange={handleChange} onSubmit={handleSubmit} />
        <form action="http://localhost:5173/login">
            <button>login</button>
        </form>
    </>
  );
};

export default Register;
