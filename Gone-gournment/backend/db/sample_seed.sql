-- Sample data seeding script for Gone Gourment
-- Usage (Windows CMD, adjust path/user/password as needed):
--   psql -h localhost -U postgres -d gonegourment -f backend/db/sample_seed.sql
-- If prompted for password, enter it (default assumed: postgres)

BEGIN;

-- Brands (id auto-generated; rely on unique constraint on code)
INSERT INTO restaurant_brands (code, name) VALUES ('TACOHUT','Taco Hut')
    ON CONFLICT (code) DO UPDATE SET name=EXCLUDED.name;
INSERT INTO restaurant_brands (code, name) VALUES ('PIZZAPAL','Pizza Pal')
    ON CONFLICT (code) DO UPDATE SET name=EXCLUDED.name;

-- Locations (use sub-select for brand_id). Upsert on unique location_code
INSERT INTO locations (brand_id, city, name, location_code)
SELECT b.id, 'New York', 'Taco Hut Manhattan', 'TH-NY-MAN' FROM restaurant_brands b WHERE b.code='TACOHUT'
ON CONFLICT (location_code) DO UPDATE SET city=EXCLUDED.city, name=EXCLUDED.name, brand_id=EXCLUDED.brand_id;
INSERT INTO locations (brand_id, city, name, location_code)
SELECT b.id, 'Los Angeles', 'Taco Hut Downtown LA', 'TH-LA-DT' FROM restaurant_brands b WHERE b.code='TACOHUT'
ON CONFLICT (location_code) DO UPDATE SET city=EXCLUDED.city, name=EXCLUDED.name, brand_id=EXCLUDED.brand_id;
INSERT INTO locations (brand_id, city, name, location_code)
SELECT b.id, 'Chicago', 'Taco Hut River North', 'TH-CHI-RN' FROM restaurant_brands b WHERE b.code='TACOHUT'
ON CONFLICT (location_code) DO UPDATE SET city=EXCLUDED.city, name=EXCLUDED.name, brand_id=EXCLUDED.brand_id;

INSERT INTO locations (brand_id, city, name, location_code)
SELECT b.id, 'New York', 'Pizza Pal Brooklyn', 'PP-NY-BK' FROM restaurant_brands b WHERE b.code='PIZZAPAL'
ON CONFLICT (location_code) DO UPDATE SET city=EXCLUDED.city, name=EXCLUDED.name, brand_id=EXCLUDED.brand_id;
INSERT INTO locations (brand_id, city, name, location_code)
SELECT b.id, 'Boston', 'Pizza Pal Cambridge', 'PP-BOS-CAM' FROM restaurant_brands b WHERE b.code='PIZZAPAL'
ON CONFLICT (location_code) DO UPDATE SET city=EXCLUDED.city, name=EXCLUDED.name, brand_id=EXCLUDED.brand_id;

-- Clean existing sample unavailable items for these demo locations (idempotent behavior)
DELETE FROM unavailable_items WHERE location_id IN (
  SELECT id FROM locations WHERE location_code IN ('TH-NY-MAN','TH-LA-DT','TH-CHI-RN','PP-NY-BK','PP-BOS-CAM')
);

-- Unavailable Items (no unique constraint -> simple inserts)
-- Taco Hut Manhattan
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id, 'S001','Spicy Salsa','Out of stock - tomatoes shortage', now() - interval '6 hours'
FROM locations l WHERE l.location_code='TH-NY-MAN';
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id, 'S002','Corn Tortilla','Supplier delay', now() - interval '12 hours'
FROM locations l WHERE l.location_code='TH-NY-MAN';

-- Taco Hut Downtown LA
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id, 'S010','Guacamole','Avocado quality issue', now() - interval '3 hours'
FROM locations l WHERE l.location_code='TH-LA-DT';

-- Taco Hut River North
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id, 'S020','Churros','Fryer maintenance', now() - interval '20 hours'
FROM locations l WHERE l.location_code='TH-CHI-RN';

-- Pizza Pal Brooklyn
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id, 'P001','Mozzarella Cheese','Late delivery', now() - interval '4 hours'
FROM locations l WHERE l.location_code='PP-NY-BK';
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id, 'P002','Pepperoni','Quality hold', now() - interval '15 hours'
FROM locations l WHERE l.location_code='PP-NY-BK';

-- Pizza Pal Cambridge
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id, 'P010','Gluten-Free Crust','High demand shortage', now() - interval '7 hours'
FROM locations l WHERE l.location_code='PP-BOS-CAM';

COMMIT;

-- Verification query (optional):
-- SELECT b.code,l.location_code,i.item_code,i.item_name,i.reason FROM unavailable_items i
--   JOIN locations l ON i.location_id=l.id
--   JOIN restaurant_brands b ON l.brand_id=b.id
-- ORDER BY b.code,l.location_code,i.item_code;
