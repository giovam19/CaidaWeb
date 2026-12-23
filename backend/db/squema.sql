DROP DATABASE IF EXISTS caida;
CREATE DATABASE caida;
\connect caida

DROP TABLE IF EXISTS users CASCADE;
CREATE TABLE users(
	id			UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
    email		VARCHAR(255),
	name		VARCHAR(255),
    username	VARCHAR(255),
    password	VARCHAR(255)
);
