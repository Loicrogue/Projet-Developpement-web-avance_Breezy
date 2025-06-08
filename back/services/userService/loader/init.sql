CREATE DATABASE UserService;
GO

USE UserService;
GO

CREATE TABLE T_user (
    id_user INT PRIMARY KEY,
    pathProfilePicture NVARCHAR(320),
    pseudo NVARCHAR(320),
    atPseudo NVARCHAR(320),
    descriptionU NVARCHAR(320),
    emplacement NVARCHAR(320),
    birthday Datetime,
    languageU INT ,
    theme INT,
);
GO