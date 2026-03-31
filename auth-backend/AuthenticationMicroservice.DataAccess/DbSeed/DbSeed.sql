CREATE TABLE "Roles"(
	"Id" SERIAL PRIMARY KEY,
	"Name" VARCHAR(100) NOT NULL
);

CREATE TABLE "Users"(
	"Id" SERIAL PRIMARY KEY,
	"Email" VARCHAR(254) NOT NULL UNIQUE,
	"PasswordHash" TEXT NOT NULL,
	"Salt" TEXT NOT NULL,
	"IsEmailConfirmed" BOOLEAN NOT NULL DEFAULT(FALSE),
	"RoleId" INTEGER NOT NULL,
	"ProfileImageUrl" TEXT NULL,
	CONSTRAINT Fk_RolesForUsers
		FOREIGN KEY ("RoleId")
		REFERENCES "Roles"("Id") ON DELETE CASCADE
);

ALTER TABLE "Users"
    ADD COLUMN "EmailConfirmationToken" TEXT NULL,
    ADD COLUMN "EmailConfirmationTokenExpires" TIMESTAMP WITH TIME ZONE NULL;

CREATE TABLE "RefreshTokens"(
	"Id" SERIAL PRIMARY KEY,
	"Token" TEXT NOT NULL,
	"ExpiresAt" TIMESTAMP WITH TIME ZONE NOT NULL,
	"UserId" INTEGER NOT NULL,
	CONSTRAINT Fk_UserForRefreshTokens
		FOREIGN KEY ("UserId")
		REFERENCES "Users"("Id") ON DELETE CASCADE
);

CREATE TABLE token_blacklist (
    token TEXT PRIMARY KEY,
    expires_at TIMESTAMP NOT NULL
);
CREATE INDEX idx_token_blacklist_expires ON token_blacklist (expires_at);