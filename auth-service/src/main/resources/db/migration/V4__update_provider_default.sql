ALTER TABLE users
ALTER COLUMN provider SET DEFAULT 'local';

UPDATE users
SET provider = LOWER(provider);