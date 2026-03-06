CREATE TABLE refresh_tokens (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    token VARCHAR(500) NOT NULL UNIQUE,
    revoked BOOLEAN DEFAULT FALSE,
    device VARCHAR(500) NOT NULL,
    ip_address VARCHAR(500) NOT NULL,
    user_agent TEXT,
    expiry_date TIMESTAMP NOT NULL,
    last_used_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);