CREATE DATABASE AuthService;
GO

USE AuthService;
GO

CREATE TABLE T_auth (
    id_authentication INT IDENTITY(1,1) PRIMARY KEY,
    userRight INT NOT NULL,
    mail NVARCHAR(320) NOT NULL ,
    password NVARCHAR(MAX) NOT NULL,
);
GO

CREATE TABLE T_refreshToken (
    id_refreshToken INT IDENTITY(1,1) PRIMARY KEY,
    token NVARCHAR(MAX) NOT NULL,
);
GO

