SELECT 1 FROM token_blacklist
WHERE token = @token AND expires_at > NOW()