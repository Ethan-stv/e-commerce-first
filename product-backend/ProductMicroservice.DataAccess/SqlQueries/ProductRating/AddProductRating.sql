INSERT INTO "ProductRatings" ("ProductId", "UserId", "Rating", "ReviewText")
VALUES (@ProductId, @UserId, @Rating, @ReviewText)
RETURNING 
    "Id" AS "RatingId",
    "ProductId",
    "UserId",
    "Rating",
    "ReviewText",
    "CreatedAt"