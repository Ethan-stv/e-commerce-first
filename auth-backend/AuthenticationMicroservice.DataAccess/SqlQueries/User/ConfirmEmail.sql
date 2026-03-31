UPDATE "Users"
SET "IsEmailConfirmed" = true,
    "EmailConfirmationToken" = NULL,
    "EmailConfirmationTokenExpires" = NULL
WHERE "EmailConfirmationToken" = @token