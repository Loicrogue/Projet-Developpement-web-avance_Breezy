CREATE DATABASE UserService;
GO

USE UserService;
GO

CREATE TABLE T_user (
    id_authentication INT PRIMARY KEY,
    pathProfilPicture NVARCHAR(320),
    pseudo NVARCHAR(320),
    atPseudo NVARCHAR(320),
    descriptionU NVARCHAR(320),
    emplacement NVARCHAR(320),
    birthday Datetime,
    languageU INT ,
    theme INT,
);
GO