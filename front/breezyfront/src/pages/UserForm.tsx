import React, { useContext, useState } from "react";
import { useCheckValidateJWT } from "../hooks/useCheckValidateJWT";
import FormComponent from "../components/formComponent";
import type { FieldProps } from "../types/FieldProps";
import { saveUserInfos } from "../services/userService";
import { useNavigate } from "react-router-dom";
import { TokenContext } from "../context/tokenContext";

const UserForm = () => {
  const navigate = useNavigate();
  //TODO : faire pp + tag qu'on veut

  useCheckValidateJWT()

  const tokenContext = useContext(TokenContext);
  const token = tokenContext?.token;
  
  const [formData, setFormData] = useState<{ [key: string]: string }>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async(e: React.FormEvent) => {
    try{
      if(token){
        e.preventDefault();
          const responseRegister = await saveUserInfos(formData, token.accessToken);
          if(responseRegister.status === 200){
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
    { name: "pseudo", label: "Pseudo", type: "text", required: true, placeholder: "", value: "", onChange: handleChange },
    { name: "at", label: "Identifiant", type: "text", required: true, placeholder: "@", value: "", onChange: handleChange },
    { name: "bio", label: "Biographie", type: "textarea", required: false, placeholder: "I am ...", value: "", onChange: handleChange },
    { name: "pp", label: "Photo de profil", type: "file", required: false, placeholder: "", value: "", onChange: handleChange },
    { name: "adress", label: "Adresse", type: "text", required: false, placeholder: "I am ...", value: "", onChange: handleChange },
    { name: "birthday", label: "Date de naissance", type: "date", required: true, placeholder: "I am ...", value: "", onChange: handleChange },
  ];

  return (
    <>
      <FormComponent title="Create your account" formData={formData} fields={fields} onChange={handleChange} onSubmit={handleSubmit} showTitle={true} />
    </>
  );
};

export default UserForm;
