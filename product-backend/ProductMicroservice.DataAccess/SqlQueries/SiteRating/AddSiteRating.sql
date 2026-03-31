INSERT INTO "SiteRatings" ("UserId", "UserName", "Rating", "ReviewText")
VALUES (@UserId, @UserName, @Rating, @ReviewText)
    RETURNING "Id", "UserId", "UserName", "Rating", "ReviewText", "CreatedAt";
