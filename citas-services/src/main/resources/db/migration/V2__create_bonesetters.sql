CREATE TABLE bonesetters (
    id BIGSERIAL PRIMARY KEY,
    image VARCHAR(255),
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    bio VARCHAR(500),
    gender VARCHAR(20),
    state VARCHAR(100),
    birth_date DATE,
    experience_years INTEGER,
    agreement VARCHAR(100),
    contact_form VARCHAR(100),
    municipality VARCHAR(100),
    status VARCHAR(30)
);
