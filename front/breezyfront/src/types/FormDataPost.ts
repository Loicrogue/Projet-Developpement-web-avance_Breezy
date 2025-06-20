export type FormDataPost = {
  content: string;
  image: File | null;
  [key: string]: string | File | null;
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