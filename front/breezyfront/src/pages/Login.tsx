import React, { useState } from "react";
import FormComponent from "../components/formComponent";
import type { FieldProps } from "../types/FieldProps";
import { login } from "../services/authService";
import { checkIfFirstLogin } from "../services/userService";
import { useNavigate } from "react-router-dom";


const Login = () => {
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState<{ [key: string]: string }>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value })); // On copie tout l'éat précédent et on modifier la clef
    };

    const handleSubmit = async(e: React.FormEvent) => {
        try{
            e.preventDefault();
            const responseRegister = await login(formData.mail, formData.password);
            if(responseRegister.status === 200){
                localStorage.setItem("accessToken", responseRegister.data.accessToken);
                localStorage.setItem("refreshToken", responseRegister.data.refreshToken);
                const responseFirstLogin = await checkIfFirstLogin();
                const isFirstLogin = responseFirstLogin.data.isFirstLogin;
                console.log("isFirstLogin", isFirstLogin);
                if (isFirstLogin) {
                    navigate('/userForm');
                } else {
                    navigate('/');
                }
            }
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        catch(error: any){
            console.log(error)
            if(error.response) alert(error.response.data.error);
        }
    };

  const fields: FieldProps[] = [
  { name: "mail", label: "Email", type: "email", required: true, placeholder: "exemple@mail.com", value: "", onChange: handleChange },
  { name: "password", label: "Password", type: "password", required: true, placeholder: "******", value: "", onChange: handleChange }
];

  return (
    <>
        <FormComponent title="Login" formData={formData} fields={fields} onChange={handleChange} onSubmit={handleSubmit} />
        <form action="http://localhost:5173/register">
            <button>register</button>
        </form>
    </>
  );
};

export default Login;
