UPDATE "Users"
SET "EmailConfirmationToken" = @token,
    "EmailConfirmationTokenExpires" = @expiresAt
WHERE "Id" = @userId