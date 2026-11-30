USE tracy_babe_ruth;

-- FOXTROT-186: checks for the sponsors table.
-- Run after 15_sponsors.sql and 16_seed_sponsors.sql


-- Test 1: the six sponsors are saved, in display order, with their logos.

SELECT id, name, logo_url, website_url, coupon_url, display_order, is_active
FROM sponsors
ORDER BY display_order, name;


-- Test 2: every sponsor has a name and a logo.

SELECT COUNT(*) AS sponsors_missing_name_or_logo
FROM sponsors
WHERE name IS NULL OR TRIM(name) = '' OR logo_url IS NULL OR TRIM(logo_url) = '';


-- Test 3: the same query the GET /api/sponsors route uses.

SELECT id, name, logo_url, website_url, coupon_url
FROM sponsors
WHERE is_active = TRUE
ORDER BY display_order, name;
