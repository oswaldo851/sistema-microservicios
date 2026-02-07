CREATE TABLE hueseros (
    id BIGSERIAL PRIMARY KEY,
    image VARCHAR(255),
    name VARCHAR(100) NOT NULL,
    nameci VARCHAR(100) NOT NULL,
    topic VARCHAR(500),
    cause VARCHAR(100),
    simp VARCHAR(100),
    solution VARCHAR(100),
    status VARCHAR(30)
);
