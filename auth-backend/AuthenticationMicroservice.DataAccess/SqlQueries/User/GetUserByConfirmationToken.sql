SELECT "Id", "Email", "PasswordHash", "Salt", "IsEmailConfirmed", "RoleId", "ProfileImageUrl",
       "EmailConfirmationToken", "EmailConfirmationTokenExpires"
FROM "Users"
WHERE "EmailConfirmationToken" = @token