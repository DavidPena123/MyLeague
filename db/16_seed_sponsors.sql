USE tracy_babe_ruth;

-- FOXTROT-188: Store the sponsor name and logo information
--
-- Run AFTER: 15_sponsors.sql

INSERT INTO sponsors (name, logo_url, website_url, display_order, coupon_url)
SELECT s.name, s.logo_url, s.website_url, s.display_order, s.coupon_url
FROM (
    SELECT 'Kona Ice' AS name,
           '/images/sponsors/kona_ice.png' AS logo_url,
           'https://www.kona-ice.com/local-site/kona-ice-of-south-san-joaquin-county/' AS website_url,
           1 AS display_order,
           NULL AS coupon_url
    UNION ALL
    SELECT 'Clark Pest Control', '/images/sponsors/clark_pest_control.png',
           'https://www.clarkpest.com/', 2, NULL
    UNION ALL
    SELECT 'Trosien Orthodontics', '/images/sponsors/Trosien_Orthodontics.png',
           'https://www.trosienorthodontics.com/', 3, NULL
    UNION ALL
    SELECT 'All American Sports Academy', '/images/sponsors/all_american_sports_academy.png',
           NULL, 4, NULL
    UNION ALL
    SELECT 'Dick''s Sporting Goods', '/images/sponsors/dicks_sporting_goods.png',
           'https://www.dickssportinggoods.com/', 5,
           'https://www.tracybaberuth.com/documents/dicks2026.pdf'
    UNION ALL
    SELECT 'Traina Thought Landscapes', '/images/sponsors/traina_thought_landscapes.png',
           'https://www.trainathought.com/', 6, NULL
) AS s
WHERE NOT EXISTS (
    SELECT 1 FROM sponsors AS sp WHERE sp.name = s.name
);
