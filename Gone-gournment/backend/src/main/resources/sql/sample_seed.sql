-- Comprehensive sample seed script
-- If app.seed.always-reseed=true this will run each startup (truncates tables)
-- Otherwise it runs once (marker-controlled) and is safe to re-run manually.

BEGIN;
-- Ensure tables exist (Hibernate should create them first). If not, you can add DDL here.

-- Truncate in FK-safe order; CASCADE to clear dependent rows; restart identities for clean IDs
TRUNCATE TABLE unavailable_items RESTART IDENTITY CASCADE;
TRUNCATE TABLE locations RESTART IDENTITY CASCADE;
TRUNCATE TABLE restaurant_brands RESTART IDENTITY CASCADE;

-- Brands
INSERT INTO restaurant_brands (code, name) VALUES
 ('TACOHUT','Taco Hut'),
 ('PIZZAPAL','Pizza Pal'),
 ('BURGERBARN','Burger Barn'),
 ('SALADSPOT','Salad Spot');

-- Locations (pair city + brand). Using explicit codes for deterministic references.
-- Taco Hut
INSERT INTO locations (brand_id, city, name, location_code) SELECT b.id,'New York','Taco Hut Manhattan','TH-NY-MAN' FROM restaurant_brands b WHERE b.code='TACOHUT';
INSERT INTO locations (brand_id, city, name, location_code) SELECT b.id,'Los Angeles','Taco Hut Downtown LA','TH-LA-DT' FROM restaurant_brands b WHERE b.code='TACOHUT';
INSERT INTO locations (brand_id, city, name, location_code) SELECT b.id,'Chicago','Taco Hut River North','TH-CHI-RN' FROM restaurant_brands b WHERE b.code='TACOHUT';
INSERT INTO locations (brand_id, city, name, location_code) SELECT b.id,'Austin','Taco Hut East Austin','TH-AUS-EA' FROM restaurant_brands b WHERE b.code='TACOHUT';

-- Pizza Pal
INSERT INTO locations (brand_id, city, name, location_code) SELECT b.id,'New York','Pizza Pal Brooklyn','PP-NY-BK' FROM restaurant_brands b WHERE b.code='PIZZAPAL';
INSERT INTO locations (brand_id, city, name, location_code) SELECT b.id,'Boston','Pizza Pal Cambridge','PP-BOS-CAM' FROM restaurant_brands b WHERE b.code='PIZZAPAL';
INSERT INTO locations (brand_id, city, name, location_code) SELECT b.id,'San Francisco','Pizza Pal Market St','PP-SF-MKT' FROM restaurant_brands b WHERE b.code='PIZZAPAL';

-- Burger Barn
INSERT INTO locations (brand_id, city, name, location_code) SELECT b.id,'New York','Burger Barn Midtown','BB-NY-MID' FROM restaurant_brands b WHERE b.code='BURGERBARN';
INSERT INTO locations (brand_id, city, name, location_code) SELECT b.id,'San Francisco','Burger Barn Marina','BB-SF-MAR' FROM restaurant_brands b WHERE b.code='BURGERBARN';
INSERT INTO locations (brand_id, city, name, location_code) SELECT b.id,'Seattle','Burger Barn Downtown','BB-SEA-DT' FROM restaurant_brands b WHERE b.code='BURGERBARN';

-- Salad Spot
INSERT INTO locations (brand_id, city, name, location_code) SELECT b.id,'Austin','Salad Spot Downtown','SS-AUS-DT' FROM restaurant_brands b WHERE b.code='SALADSPOT';
INSERT INTO locations (brand_id, city, name, location_code) SELECT b.id,'New York','Salad Spot SoHo','SS-NY-SOHO' FROM restaurant_brands b WHERE b.code='SALADSPOT';

-- Unavailable Items
-- Taco Hut Items
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id,'S001','Spicy Salsa','Out of stock - tomatoes shortage', now() - interval '6 hours' FROM locations l WHERE l.location_code='TH-NY-MAN';
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id,'S002','Corn Tortilla','Supplier delay', now() - interval '12 hours' FROM locations l WHERE l.location_code='TH-NY-MAN';
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id,'S010','Guacamole','Avocado quality issue', now() - interval '3 hours' FROM locations l WHERE l.location_code='TH-LA-DT';
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id,'S020','Churros','Fryer maintenance', now() - interval '20 hours' FROM locations l WHERE l.location_code='TH-CHI-RN';
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id,'S030','Queso Dip','Cheese batch recall', now() - interval '9 hours' FROM locations l WHERE l.location_code='TH-AUS-EA';

-- Pizza Pal Items
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id,'P001','Mozzarella Cheese','Late delivery', now() - interval '4 hours' FROM locations l WHERE l.location_code='PP-NY-BK';
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id,'P002','Pepperoni','Quality hold', now() - interval '15 hours' FROM locations l WHERE l.location_code='PP-NY-BK';
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id,'P010','Gluten-Free Crust','High demand shortage', now() - interval '7 hours' FROM locations l WHERE l.location_code='PP-BOS-CAM';
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id,'P020','Vegan Cheese','Supplier certification pending', now() - interval '2 hours' FROM locations l WHERE l.location_code='PP-SF-MKT';

-- Burger Barn Items
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id,'B001','Brioche Bun','Bakery oven failure', now() - interval '5 hours' FROM locations l WHERE l.location_code='BB-NY-MID';
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id,'B010','Truffle Aioli','Ingredient shortage', now() - interval '11 hours' FROM locations l WHERE l.location_code='BB-SF-MAR';
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id,'B020','Plant-Based Patty','Packaging recall', now() - interval '8 hours' FROM locations l WHERE l.location_code='BB-SEA-DT';

-- Salad Spot Items
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id,'SS01','Kale Mix','Washed greens contamination check', now() - interval '10 hours' FROM locations l WHERE l.location_code='SS-AUS-DT';
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id,'SS02','Avocado Slices','Ripeness failure batch', now() - interval '6 hours' FROM locations l WHERE l.location_code='SS-AUS-DT';
INSERT INTO unavailable_items (location_id, item_code, item_name, reason, reported_at)
SELECT l.id,'SS10','Quinoa Base','Storage humidity issue', now() - interval '14 hours' FROM locations l WHERE l.location_code='SS-NY-SOHO';

COMMIT;
