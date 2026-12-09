CREATE TABLE
    password_reset_tokens (
        id UUID PRIMARY KEY,
        token VARCHAR(100) NOT NULL UNIQUE,
        user_id UUID NOT NULL,
        expiry_date TIMESTAMPTZ NOT NULL,
        is_used BOOLEAN NOT NULL DEFAULT FALSE,
        CONSTRAINT fk_password_reset_user FOREIGN KEY (user_id) REFERENCES app_user (id) ON DELETE CASCADE
    );