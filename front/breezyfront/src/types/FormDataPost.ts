export type FormDataPost = {
  content: string;
  image: File | null;
  [key: string]: string | File | null;
};

export type FormDataEdit = {
  id: string | null;
  content: string;
  isOldImage: boolean; 
  image: File | null;
  [key: string]: string | File | null | boolean;
};

export type FormDataInfoUserPost = {
  pseudo: string;
  at: string;
  bio: string;
  adress: string;
  birthday: Date | null;
  image: File | null;
  [key: string]: string | File | Date| null;
};