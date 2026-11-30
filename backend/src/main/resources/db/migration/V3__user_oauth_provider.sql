CREATE TABLE
    user_oauth_provider (
        id UUID PRIMARY KEY,
        user_id UUID NOT NULL,
        provider VARCHAR(100) NOT NULL,
        provider_id VARCHAR(500) NOT NULL,
        created_at TIMESTAMPTZ NOT NULL,
        updated_at TIMESTAMPTZ NOT NULL,
        CONSTRAINT fk_user_oauth_provider_user FOREIGN KEY (user_id) REFERENCES app_user (id),
        CONSTRAINT uk_user_oauth_provider_provider_id UNIQUE (provider, provider_id),
        CONSTRAINT uk_user_oauth_provider_user_id_provider UNIQUE (user_id, provider)
    );