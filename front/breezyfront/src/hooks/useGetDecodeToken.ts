import { useEffect, useState } from "react";
import type { UserType } from "../types/UserType";
import { decodeToken } from "../services/userService";

export function useDecodeToken() {
  const [connectedUser, setConnectedUser] = useState<UserType>();
  
  const fetchPosts = async () => {
    const data = await decodeToken();
    if(data)
        setConnectedUser(data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return {connectedUser}; 
}
