CREATE TABLE IF NOT EXISTS "Categories" (
    "Id" SERIAL PRIMARY KEY,
    "Name" VARCHAR(100) NOT NULL,
    "Description" TEXT
);

CREATE TABLE IF NOT EXISTS "Sizes" (
    "Id" SERIAL PRIMARY KEY,
    "Name" VARCHAR(20) NOT NULL
);

CREATE TABLE IF NOT EXISTS "Colors" (
    "Id" SERIAL PRIMARY KEY,
    "Name" VARCHAR(50) NOT NULL,
    "HexCode" VARCHAR(7) NOT NULL
);

CREATE TABLE IF NOT EXISTS "Products" (
    "Id" SERIAL PRIMARY KEY,
    "Name" VARCHAR(100) NOT NULL,
    "Description" TEXT,
    "CategoryId" INT,
    "Price" DECIMAL(18, 2) NOT NULL,
    "PhotoUrl" VARCHAR(500),
    "CreatedAt" TIMESTAMP DEFAULT NOW(),
    "UpdatedAt" TIMESTAMP DEFAULT NOW(),
    FOREIGN KEY ("CategoryId") REFERENCES "Categories"("Id")
);

CREATE TABLE IF NOT EXISTS "ProductVariants" (
    "Id" SERIAL PRIMARY KEY,
    "ProductId" INT NOT NULL,
    "SizeId" INT DEFAULT NULL,
    "ColorId" INT DEFAULT NULL,
    "Quantity" INT NOT NULL DEFAULT 0,
    "SKU" VARCHAR(100) UNIQUE,
    FOREIGN KEY ("ProductId") REFERENCES "Products"("Id") ON DELETE CASCADE,
    FOREIGN KEY ("SizeId") REFERENCES "Sizes"("Id"),
    FOREIGN KEY ("ColorId") REFERENCES "Colors"("Id"),
    CONSTRAINT uc_product_size_color UNIQUE ("ProductId", "SizeId", "ColorId")
);

CREATE TABLE IF NOT EXISTS "SiteRatings" (
    "Id" SERIAL PRIMARY KEY,
    "UserId" INT NOT NULL,
    "Rating" INT NOT NULL CHECK ("Rating" BETWEEN 1 AND 5),
    "ReviewText" TEXT,
    "CreatedAt" TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "ProductRatings" (
    "Id" SERIAL PRIMARY KEY,
    "ProductId" INT NOT NULL,
    "UserId" INT NOT NULL,
    "Rating" INT NOT NULL CHECK ("Rating" BETWEEN 1 AND 5),
    "ReviewText" TEXT,
    "CreatedAt" TIMESTAMP DEFAULT NOW(),
    FOREIGN KEY ("ProductId") REFERENCES "Products"("Id") ON DELETE CASCADE
);

CREATE INDEX idx_product_ratings_product_id ON "ProductRatings" ("ProductId");
CREATE INDEX idx_product_ratings_user_id ON "ProductRatings" ("UserId");
CREATE INDEX idx_product_variants_product ON "ProductVariants" ("ProductId");
CREATE INDEX idx_product_variants_size ON "ProductVariants" ("SizeId");
CREATE INDEX idx_product_variants_color ON "ProductVariants" ("ColorId");

CREATE TABLE IF NOT EXISTS "OrderStatuses" (
    "Id" SERIAL PRIMARY KEY,
    "Name" VARCHAR(50) NOT NULL UNIQUE,
    "Description" TEXT
);

CREATE TABLE IF NOT EXISTS "Orders" (
    "Id" SERIAL PRIMARY KEY,
    "UserId" INT NOT NULL,
    "OrdersNumber" VARCHAR(50) UNIQUE NOT NULL DEFAULT CONCAT('ORD-', EXTRACT(EPOCH FROM NOW())::BIGINT, '-', FLOOR(RANDOM() * 10000)::INT),
    "TotalAmount" DECIMAL(18, 2) NOT NULL,
    "Country" VARCHAR(100) NOT NULL,
    "FirstName" VARCHAR(100) NOT NULL,
    "LastName" VARCHAR(100) NOT NULL,
    "Company" VARCHAR(100),
    "DeliveryOption" VARCHAR(50) NOT NULL,
    "Address" TEXT NOT NULL,
    "Appartment" VARCHAR(100),
    "PostalCode" VARCHAR(20) NOT NULL,
    "City" VARCHAR(100) NOT NULL,
    "Phone" VARCHAR(50) NOT NULL,
    "TaxAmout" DECIMAL(18, 2) NOT NULL DEFAULT 0,
    "ShippingAmount" DECIMAL(18, 2) NOT NULL DEFAULT 0,
    "DiscountAmount" DECIMAL(18, 2) NOT NULL DEFAULT 0,
    "FinalAmount" DECIMAL(18, 2) NOT NULL,
    "StatusId" INT NOT NULL DEFAULT 1,
    "PromoCode" VARCHAR(50),
    "CreatedAt" TIMESTAMP DEFAULT NOW(),
    "UpdatedAt" TIMESTAMP DEFAULT NOW(),
    FOREIGN KEY ("StatusId") REFERENCES "OrderStatuses"("Id")
);

CREATE TABLE IF NOT EXISTS "OrderItems" (
    "Id" SERIAL PRIMARY KEY,
    "OrderId" INT NOT NULL,
    "ProductId" VARCHAR(255),
    "VariantId" INT,
    "Quantity" INT NOT NULL CHECK ("Quantity" > 0),
    "UnitPrice" DECIMAL(18, 2) NOT NULL,
    "TotalPrice" DECIMAL(18, 2) NOT NULL,
    "SizeName" VARCHAR(50),
    "ColorName" VARCHAR(50),
    "ColorHex" VARCHAR(7),
    FOREIGN KEY ("OrderId") REFERENCES "Orders"("Id") ON DELETE CASCADE,
    FOREIGN KEY ("VariantId") REFERENCES "ProductVariants"("Id")
);

-- Сначала создаем функцию
CREATE OR REPLACE FUNCTION update_product_variant_quantity()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW."VariantId" IS NOT NULL THEN
UPDATE "ProductVariants"
SET "Quantity" = "Quantity" - NEW."Quantity"
WHERE "Id" = NEW."VariantId";
END IF;

RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Потом создаем триггер
CREATE OR REPLACE TRIGGER trg_update_variant_quantity
    AFTER INSERT ON "OrderItems"
    FOR EACH ROW
    EXECUTE FUNCTION update_product_variant_quantity();

CREATE TABLE IF NOT EXISTS "ShippingAddresses" (
    "Id" SERIAL PRIMARY KEY,
    "OrderId" INT NOT NULL UNIQUE,
    "FirstName" VARCHAR(100) NOT NULL,
    "LastName" VARCHAR(100) NOT NULL,
    "Email" VARCHAR(255) NOT NULL,
    "Phone" VARCHAR(50) NOT NULL,
    "Country" VARCHAR(100) NOT NULL,
    "Address" TEXT NOT NULL,
    "Apartment" VARCHAR(100),
    "City" VARCHAR(100) NOT NULL,
    "PostalCode" VARCHAR(20) NOT NULL,
    "Company" VARCHAR(100),
    "CreatedAt" TIMESTAMP DEFAULT NOW(),
    FOREIGN KEY ("OrderId") REFERENCES "Orders"("Id") ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS "ShippingMethods" (
    "Id" SERIAL PRIMARY KEY,
    "Name" VARCHAR(100) NOT NULL,
    "Description" TEXT,
    "Price" DECIMAL(18, 2) NOT NULL,
    "MinDays" INT NOT NULL,
    "MaxDays" INT NOT NULL,
    "IsActive" BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS "OrderShipping" (
    "Id" SERIAL PRIMARY KEY,
    "OrderId" INT NOT NULL UNIQUE,
    "ShippingMethodId" INT NOT NULL,
    "TrackingNumber" VARCHAR(100),
    "EstimatedDelivery" TIMESTAMP,
    "ShippedAt" TIMESTAMP,
    "DeliveredAt" TIMESTAMP,
    FOREIGN KEY ("OrderId") REFERENCES "Orders"("Id") ON DELETE CASCADE,
    FOREIGN KEY ("ShippingMethodId") REFERENCES "ShippingMethods"("Id")
);

CREATE TABLE IF NOT EXISTS "PaymentStatuses" (
    "Id" SERIAL PRIMARY KEY,
    "Name" VARCHAR(50) NOT NULL UNIQUE,
    "Description" TEXT
);

CREATE TABLE IF NOT EXISTS "Payments" (
    "Id" SERIAL PRIMARY KEY,
    "OrderId" INT NOT NULL UNIQUE,
    "PaymentIntentId" VARCHAR(255),
    "StatusId" INT NOT NULL,
    "Amount" DECIMAL(18, 2) NOT NULL,
    "Currency" VARCHAR(3) DEFAULT 'USD',
    "PaymentMethod" VARCHAR(50) NOT NULL,
    "CardLast4" VARCHAR(4),
    "CardBrand" VARCHAR(50),
    "PaidAt" TIMESTAMP,
    "RefundedAt" TIMESTAMP,
    "RefundAmount" DECIMAL(18, 2) DEFAULT 0,
    "CreatedAt" TIMESTAMP DEFAULT NOW(),
    "UpdatedAt" TIMESTAMP DEFAULT NOW(),
    FOREIGN KEY ("OrderId") REFERENCES "Orders"("Id") ON DELETE CASCADE,
    FOREIGN KEY ("StatusId") REFERENCES "PaymentStatuses"("Id")
);

CREATE TABLE IF NOT EXISTS "PromoCodes" (
    "Id" SERIAL PRIMARY KEY,
    "Code" VARCHAR(50) UNIQUE NOT NULL,
    "Description" TEXT,
    "DiscountType" VARCHAR(20) NOT NULL CHECK ("DiscountType" IN ('Percentage', 'Fixed')),
    "DiscountValue" DECIMAL(18, 2) NOT NULL,
    "MinOrderAmount" DECIMAL(18, 2) DEFAULT 0,
    "MaxUses" INT,
    "UsedCount" INT DEFAULT 0,
    "ValidFrom" TIMESTAMP DEFAULT NOW(),
    "ValidTo" TIMESTAMP,
    "IsActive" BOOLEAN DEFAULT TRUE,
    "CreatedAt" TIMESTAMP DEFAULT NOW()
);

INSERT INTO "OrderStatuses" ("Name", "Description")
VALUES
    ('Pending', 'Order is pending payment confirmation'),
    ('Processing', 'Order is being processed'),
    ('Shipped', 'Order has been shipped'),
    ('Delivered', 'Order has been delivered'),
    ('Cancelled', 'Order has been cancelled'),
    ('Refunded', 'Order has been refunded')
    ON CONFLICT DO NOTHING;

INSERT INTO "PaymentStatuses" ("Name", "Description")
VALUES
    ('Pending', 'Payment is pending'),
    ('Processing', 'Payment is being processed'),
    ('Succeeded', 'Payment was successful'),
    ('Failed', 'Payment failed'),
    ('Refunded', 'Payment has been refunded'),
    ('Cancelled', 'Payment was cancelled')
    ON CONFLICT DO NOTHING;

INSERT INTO "ShippingMethods" ("Name", "Description", "Price", "MinDays", "MaxDays")
VALUES
    ('Standard Shipping', 'Regular shipping with tracking', 15.00, 5, 10),
    ('Express Shipping', 'Fast shipping with priority handling', 35.00, 2, 4),
    ('Free Shipping', 'Free standard shipping', 0.00, 7, 14),
    ('Next Day Delivery', 'Next business day delivery', 50.00, 1, 1),
    ('International Standard', 'International standard shipping', 25.00, 10, 21),
    ('International Express', 'International express shipping', 60.00, 5, 10)
    ON CONFLICT DO NOTHING;

INSERT INTO "PromoCodes" ("Code", "Description", "DiscountType", "DiscountValue", "MinOrderAmount", "MaxUses", "ValidTo")
VALUES
    ('WELCOME10', '10% off for new customers', 'Percentage', 10.00, 50.00, 1000, NOW() + INTERVAL '1 year'),
    ('FREESHIP', 'Free shipping on orders over $100', 'Fixed', 15.00, 100.00, NULL, NOW() + INTERVAL '6 months'),
    ('SUMMER25', '25% off summer collection', 'Percentage', 25.00, 75.00, 500, NOW() + INTERVAL '3 months')
    ON CONFLICT DO NOTHING;


INSERT INTO "Categories" ("Name", "Description")
VALUES
    ('T-shirts', 't-shirt'),
    ('Shirts', 'shirt'),
    ('Jeans', 'Denim pants'),
    ('Hoodie', 'hoodie')
    ON CONFLICT DO NOTHING;

INSERT INTO "Sizes" ("Name")
VALUES ('S'), ('M'), ('L'), ('XL'), ('XXL'), ('3XL'), ('4XL')
    ON CONFLICT DO NOTHING;

INSERT INTO "Colors" ("Name", "HexCode")
VALUES
    ('Red', '#FF0000'),
    ('Blue', '#0000FF'),
    ('Green', '#00FF00'),
    ('Black', '#000000'),
    ('White', '#FFFFFF'),
    ('Yellow', '#FFFF00'),
    ('Orange', '#FFA500'),
    ('Purple', '#800080'),
    ('Pink', '#FFC0CB'),
    ('Brown', '#A52A2A'),
    ('Gray', '#808080'),
    ('Cyan', '#00FFFF'),
    ('Magenta', '#FF00FF'),
    ('Lime', '#00FF00'),
    ('Navy', '#000080'),
    ('Teal', '#008080'),
    ('Olive', '#808000'),
    ('Maroon', '#800000'),
    ('Silver', '#C0C0C0'),
    ('Gold', '#FFD700')
    ON CONFLICT DO NOTHING;

ALTER TABLE "SiteRatings" ADD COLUMN "UserName" VARCHAR(100) NOT NULL;
ALTER TABLE "ProductRatings" ADD COLUMN "UserName" VARCHAR(100) NOT NULL;

CREATE INDEX idx_orders_user_id ON "Orders" ("UserId");
CREATE INDEX idx_orders_status ON "Orders" ("StatusId");
CREATE INDEX idx_orders_created_at ON "Orders" ("CreatedAt");

CREATE INDEX idx_order_items_order ON "OrderItems" ("OrderId");
CREATE INDEX idx_order_items_product ON "OrderItems" ("ProductId");
CREATE INDEX idx_order_items_variant ON "OrderItems" ("VariantId");

CREATE INDEX idx_shipping_address_order ON "ShippingAddresses" ("OrderId");

CREATE INDEX idx_order_shipping_order ON "OrderShipping" ("OrderId");
CREATE INDEX idx_order_shipping_tracking ON "OrderShipping" ("TrackingNumber");

CREATE INDEX idx_payments_order ON "Payments" ("OrderId");
CREATE INDEX idx_payments_status ON "Payments" ("StatusId");
CREATE INDEX idx_payments_intent ON "Payments" ("PaymentIntentId");

CREATE INDEX idx_promo_codes_code ON "PromoCodes" ("Code");
CREATE INDEX idx_promo_codes_active ON "PromoCodes" ("IsActive", "ValidFrom", "ValidTo");