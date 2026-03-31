INSERT INTO token_blacklist (token, expires_at)
VALUES (@token, @expiresAt)
    ON CONFLICT (token) DO UPDATE SET expires_at = @expiresAt