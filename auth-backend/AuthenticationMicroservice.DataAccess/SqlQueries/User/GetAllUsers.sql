SELECT
    u."Id",
    u."Email",
    u."PasswordHash",
    u."Salt",
    u."IsEmailConfirmed",
    u."RoleId",
    u."ProfileImageUrl",
    r."Name" as "RoleName"
FROM "Users" u
         INNER JOIN "Roles" r ON u."RoleId" = r."Id"
ORDER BY u."Id"