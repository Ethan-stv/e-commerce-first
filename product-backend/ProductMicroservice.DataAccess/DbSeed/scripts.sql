CREATE OR REPLACE FUNCTION fn_UpdateProduct(
    p_id INT,
    p_name VARCHAR(100),
    p_description TEXT,
    p_category_id INT,
    p_price DECIMAL(18, 2),
    p_photo_url VARCHAR(500)
)
RETURNS TABLE (
    product_id INT,
    product_name VARCHAR(100),
    product_description TEXT,
    product_category_id INT,
    product_price DECIMAL(18, 2),
    product_photo_url VARCHAR(500),
    product_created_at TIMESTAMP,
    product_updated_at TIMESTAMP
) AS $$
BEGIN
UPDATE "Products"
SET
    "Name" = p_name,
    "Description" = p_description,
    "CategoryId" = p_category_id,
    "Price" = p_price,
    "PhotoUrl" = p_photo_url,
    "UpdatedAt" = NOW()
WHERE "Id" = p_id;

RETURN QUERY
SELECT
    p."Id",
    p."Name",
    p."Description",
    p."CategoryId",
    p."Price",
    p."PhotoUrl",
    p."CreatedAt",
    p."UpdatedAt"
FROM "Products" p
WHERE p."Id" = p_id;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION fn_DeleteProduct(p_id INT)
RETURNS BOOLEAN AS $$
DECLARE
rows_deleted INT;
BEGIN
DELETE FROM "Products" WHERE "Id" = p_id;
GET DIAGNOSTICS rows_deleted = ROW_COUNT;
RETURN rows_deleted > 0;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION fn_GetProductById(p_id INT)
RETURNS TABLE (
    "Id" INT,
    "Name" VARCHAR(100),
    "Description" TEXT,
    "Category" VARCHAR(100),
    "Price" DECIMAL(18, 2),
    "PhotoUrl" VARCHAR(500),
    "CreatedAt" TIMESTAMP,
    "UpdatedAt" TIMESTAMP,
    "Variants" TEXT,
    "Ratings" TEXT,
    "AverageRating" DECIMAL(3, 2)
) AS $$
BEGIN
RETURN QUERY
SELECT
    p."Id",
    p."Name",
    p."Description",
    c."Name" AS "Category",
    p."Price",
    p."PhotoUrl",
    p."CreatedAt",
    p."UpdatedAt",
    COALESCE((
                 SELECT jsonb_agg(jsonb_build_object(
                         'id', pv."Id",
                         'productId', pv."ProductId",
                         'sizeId', pv."SizeId",
                         'sizeName', sz."Name",
                         'colorId', pv."ColorId",
                         'colorName', cl."Name",
                         'colorHex', cl."HexCode",
                         'quantity', pv."Quantity",
                         'sku', pv."SKU"
                                  ))
                 FROM "ProductVariants" pv
                          LEFT JOIN "Sizes" sz ON pv."SizeId" = sz."Id"
                          LEFT JOIN "Colors" cl ON pv."ColorId" = cl."Id"
                 WHERE pv."ProductId" = p."Id"
             ), '[]'::jsonb)::TEXT AS "Variants",
    COALESCE((
                 SELECT jsonb_agg(jsonb_build_object(
                         'id', pr."Id",
                         'userId', pr."UserId",
                         'userName', pr."UserName",
                         'rating', pr."Rating",
                         'reviewText', pr."ReviewText",
                         'createdAt', pr."CreatedAt"
                                  ))
                 FROM "ProductRatings" pr
                 WHERE pr."ProductId" = p."Id"
             ), '[]'::jsonb)::TEXT AS "Ratings",
    COALESCE(fn_get_average_product_rating(p."Id"), 0) AS "AverageRating"
FROM "Products" p
         LEFT JOIN "Categories" c ON p."CategoryId" = c."Id"
WHERE p."Id" = p_id;
END;
$$ LANGUAGE plpgsql;
   
CREATE OR REPLACE FUNCTION fn_get_average_site_rating()
RETURNS DECIMAL(3, 2) AS $$
BEGIN
RETURN (SELECT AVG("Rating")::DECIMAL(3, 2) FROM "SiteRatings");
END;
$$ LANGUAGE plpgsql;
   
CREATE OR REPLACE FUNCTION fn_get_all_site_ratings()
RETURNS TABLE (
    "Id" INT,
    "UserId" INT,
    "Rating" INT,
    "ReviewText" TEXT,
    "CreatedAt" TIMESTAMP
) AS $$
BEGIN
RETURN QUERY
SELECT sr."Id", sr."UserId", sr."Rating", sr."ReviewText", sr."CreatedAt"
FROM "SiteRatings" sr
ORDER BY sr."CreatedAt" DESC;
END;
$$ LANGUAGE plpgsql;
   
CREATE OR REPLACE FUNCTION fn_add_site_rating(
    p_user_id INT,
    p_user_name VARCHAR(100),
    p_rating INT,
    p_review_text TEXT
)
RETURNS TABLE (
    "Id" INT,
    "UserId" INT,
    "UserName" VARCHAR(100),
    "Rating" INT,
    "ReviewText" TEXT,
    "CreatedAt" TIMESTAMP
) AS $$
BEGIN
RETURN QUERY
    INSERT INTO "SiteRatings" ("UserId", "UserName", "Rating", "ReviewText")
    VALUES (p_user_id, p_user_name, p_rating, p_review_text)
    RETURNING "Id", "UserId", "UserName", "Rating", "ReviewText", "CreatedAt";
END;
$$ LANGUAGE plpgsql;
   
CREATE OR REPLACE FUNCTION fn_add_product_rating(
    p_product_id INT,
    p_user_id INT,
    p_user_name VARCHAR(100),
    p_rating INT,
    p_review_text TEXT
)
RETURNS TABLE (
    "Id" INT,
    "ProductId" INT,
    "UserId" INT,
    "UserName" VARCHAR(100),
    "Rating" INT,
    "ReviewText" TEXT,
    "CreatedAt" TIMESTAMP
) AS $$
BEGIN
RETURN QUERY
    INSERT INTO "ProductRatings" ("ProductId", "UserId", "UserName", "Rating", "ReviewText")
    VALUES (p_product_id, p_user_id, p_user_name, p_rating, p_review_text)
    RETURNING "Id", "ProductId", "UserId", "UserName", "Rating", "ReviewText", "CreatedAt";
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION fn_get_product_ratings(p_product_id INT)
RETURNS TABLE (
    "Id" INT,
    "ProductId" INT,
    "UserId" INT,
    "UserName" VARCHAR(100),
    "Rating" INT,
    "ReviewText" TEXT,
    "CreatedAt" TIMESTAMP
) AS $$
BEGIN
RETURN QUERY
SELECT pr."Id", pr."ProductId", pr."UserId", pr."UserName", pr."Rating", pr."ReviewText", pr."CreatedAt"
FROM "ProductRatings" pr
WHERE pr."ProductId" = p_product_id
ORDER BY pr."CreatedAt" DESC;
END;
$$ LANGUAGE plpgsql;
   
CREATE OR REPLACE FUNCTION fn_CreateProduct(
    p_name VARCHAR(100),
    p_description TEXT,
    p_category_id INT,
    p_price DECIMAL(18, 2),
    p_photo_url VARCHAR(500)
)
RETURNS TABLE(
    Id INT,
    Name VARCHAR(100),
    Description TEXT,
    CategoryId INT,
    Price DECIMAL(18, 2),
    PhotoUrl VARCHAR(500),
    CreatedAt TIMESTAMP,
    UpdatedAt TIMESTAMP)
AS $$
DECLARE
    product_id INT;
BEGIN
    INSERT INTO "Products" ("Name", "Description", "CategoryId", "Price", "PhotoUrl")
    VALUES (p_name, p_description, p_category_id, p_price, p_photo_url)
    RETURNING "Id" INTO product_id;
    
    RETURN QUERY
    SELECT
        p."Id",
        p."Name",
        p."Description",
        p."CategoryId",
        p."Price",
        p."PhotoUrl",
        p."CreatedAt",
        p."UpdatedAt"
    FROM "Products" p
    WHERE p."Id" = product_id;
END;
$$ LANGUAGE plpgsql;
   
CREATE OR REPLACE FUNCTION fn_get_average_product_rating(p_product_id INT)
RETURNS DECIMAL(3, 2) AS $$
BEGIN
RETURN (
    SELECT AVG("Rating")::DECIMAL(3, 2)
    FROM "ProductRatings"
    WHERE "ProductId" = p_product_id
);
END;
$$ LANGUAGE plpgsql;
   
CREATE OR REPLACE FUNCTION fn_GetProductsPaginated(
    p_page INT DEFAULT 1,
    p_page_size INT DEFAULT 10,
    p_category_id INT DEFAULT NULL,
    p_search_term VARCHAR(255) DEFAULT NULL
)
RETURNS TABLE (
    "Id" INT,
    "Name" VARCHAR(100),
    "Description" TEXT,
    "Category" VARCHAR(100),
    "Price" DECIMAL(18, 2),
    "PhotoUrl" VARCHAR(500),
    "CreatedAt" TIMESTAMP,
    "UpdatedAt" TIMESTAMP,
    "Variants" TEXT,
    "Ratings" TEXT,
    "AverageRating" DECIMAL(3, 2),
    "TotalCount" BIGINT
) AS $$
DECLARE
offset_value INT;
BEGIN
    offset_value := (p_page - 1) * p_page_size;

RETURN QUERY
    WITH filtered_products AS (
        SELECT 
            p."Id",
            p."Name",
            p."Description",
            c."Name" AS "Category",
            p."Price",
            p."PhotoUrl",
            p."CreatedAt",
            p."UpdatedAt",
            COALESCE((
                SELECT jsonb_agg(jsonb_build_object(
                    'id', pv."Id",
                    'productId', pv."ProductId",
                    'sizeId', pv."SizeId",
                    'sizeName', sz."Name",
                    'colorId', pv."ColorId",
                    'colorName', cl."Name",
                    'colorHex', cl."HexCode",
                    'quantity', pv."Quantity",
                    'sku', pv."SKU"
                ))
                FROM "ProductVariants" pv
                LEFT JOIN "Sizes" sz ON pv."SizeId" = sz."Id"
                LEFT JOIN "Colors" cl ON pv."ColorId" = cl."Id"
                WHERE pv."ProductId" = p."Id"
            ), '[]'::jsonb)::TEXT AS "Variants",
            COALESCE((
                SELECT jsonb_agg(jsonb_build_object(
                    'id', pr."Id",
                    'userId', pr."UserId",
                    'userName', pr."UserName",
                    'rating', pr."Rating",
                    'reviewText', pr."ReviewText",
                    'createdAt', pr."CreatedAt"
                ))
                FROM "ProductRatings" pr
                WHERE pr."ProductId" = p."Id"
            ), '[]'::jsonb)::TEXT AS "Ratings",
            COALESCE(fn_get_average_product_rating(p."Id"), 0) AS "AverageRating",
            COUNT(*) OVER() AS "TotalCount"
        FROM "Products" p
        LEFT JOIN "Categories" c ON p."CategoryId" = c."Id"
        WHERE 
            (p_category_id IS NULL OR p."CategoryId" = p_category_id)
            AND (
                p_search_term IS NULL 
                OR p."Name" ILIKE '%' || p_search_term || '%'
                OR p."Description" ILIKE '%' || p_search_term || '%'
                OR c."Name" ILIKE '%' || p_search_term || '%'
            )
        ORDER BY p."CreatedAt" DESC
        LIMIT p_page_size
        OFFSET offset_value
    )
SELECT
    fp."Id",
    fp."Name",
    fp."Description",
    fp."Category",
    fp."Price",
    fp."PhotoUrl",
    fp."CreatedAt",
    fp."UpdatedAt",
    fp."Variants",
    fp."Ratings",
    fp."AverageRating",
    fp."TotalCount"
FROM filtered_products fp;
END;
$$ LANGUAGE plpgsql;
   
CREATE OR REPLACE FUNCTION fn_AddProductVariant(
    p_product_id INT,
    p_size_name VARCHAR(20),
    p_color_name VARCHAR(50),
    p_quantity INT,
    p_sku VARCHAR(100) DEFAULT NULL
)
RETURNS TABLE (
    id INT,
    productId INT,
    sizeId INT,
    sizeName VARCHAR(20),
    colorId INT,
    colorName VARCHAR(50),
    colorHex VARCHAR(7),
    quantity INT,
    sku VARCHAR(100)
) AS $$
DECLARE
v_size_id INT;
    v_color_id INT;
    variant_id INT;
BEGIN
    IF p_size_name IS NOT NULL THEN
SELECT "Id" INTO v_size_id FROM "Sizes" WHERE "Name" = p_size_name;
IF v_size_id IS NULL THEN
            RAISE EXCEPTION 'Size not found: %', p_size_name;
END IF;
ELSE
        v_size_id := NULL;
END IF;
    
    IF p_color_name IS NOT NULL THEN
SELECT "Id", "HexCode" INTO v_color_id FROM "Colors" WHERE "Name" = p_color_name;
IF v_color_id IS NULL THEN
            RAISE EXCEPTION 'Color not found: %', p_color_name;
END IF;
ELSE
        v_color_id := NULL;
END IF;
    
INSERT INTO "ProductVariants" ("ProductId", "SizeId", "ColorId", "Quantity", "SKU")
VALUES (p_product_id, v_size_id, v_color_id, p_quantity, p_sku)
    RETURNING "Id" INTO variant_id;

RETURN QUERY
SELECT
    pv."Id",
    pv."ProductId",
    pv."SizeId",
    s."Name" AS sizeName,
    pv."ColorId",
    c."Name" AS colorName,
    c."HexCode" AS colorHex,
    pv."Quantity",
    pv."SKU" AS sku
FROM "ProductVariants" pv
         LEFT JOIN "Sizes" s ON pv."SizeId" = s."Id"
         LEFT JOIN "Colors" c ON pv."ColorId" = c."Id"
WHERE pv."Id" = variant_id;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION fn_UpdateProductVariantQuantity(
    p_product_id INT,
    p_size_name VARCHAR(20),
    p_color_name VARCHAR(50),
    p_quantity INT
)
RETURNS BOOLEAN AS $$
DECLARE
v_size_id INT;
    v_color_id INT;
    rows_updated INT;
BEGIN
    IF p_size_name IS NOT NULL THEN
SELECT "Id" INTO v_size_id FROM "Sizes" WHERE "Name" = p_size_name;
IF v_size_id IS NULL THEN
            RAISE EXCEPTION 'Size not found: %', p_size_name;
END IF;
ELSE
        v_size_id := NULL;
END IF;
    
    IF p_color_name IS NOT NULL THEN
SELECT "Id" INTO v_color_id FROM "Colors" WHERE "Name" = p_color_name;
IF v_color_id IS NULL THEN
            RAISE EXCEPTION 'Color not found: %', p_color_name;
END IF;
ELSE
        v_color_id := NULL;
END IF;
    
UPDATE "ProductVariants"
SET "Quantity" = p_quantity
WHERE "ProductId" = p_product_id
  AND ("SizeId" = v_size_id OR ("SizeId" IS NULL AND v_size_id IS NULL))
  AND ("ColorId" = v_color_id OR ("ColorId" IS NULL AND v_color_id IS NULL));

GET DIAGNOSTICS rows_updated = ROW_COUNT;

RETURN rows_updated > 0;
END;
$$ LANGUAGE plpgsql;   
   
CREATE OR REPLACE FUNCTION fn_DeleteProductVariant(
    p_variant_id INT
)
RETURNS BOOLEAN AS $$
DECLARE
rows_deleted INT;
BEGIN
DELETE FROM "ProductVariants" WHERE "Id" = p_variant_id;
GET DIAGNOSTICS rows_deleted = ROW_COUNT;
RETURN rows_deleted > 0;
END;
$$ LANGUAGE plpgsql;