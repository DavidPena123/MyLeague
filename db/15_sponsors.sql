USE tracy_babe_ruth;

-- FOXTROT-186 & FOXTROT-187: Create a sponsors table & add sponsors

CREATE TABLE IF NOT EXISTS sponsors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    logo_url VARCHAR(255) NOT NULL,           -- a path like /images/sponsors/kona_ice.png, or a full https:// link
    website_url VARCHAR(255) NULL,            -- empty if the sponsor has no website
    display_order INT DEFAULT 0,              -- lower numbers show first
    is_active BOOLEAN DEFAULT TRUE,           -- FALSE hides a sponsor without deleting it
    coupon_url VARCHAR(255) NULL,             -- only sponsors with a coupon (Dick's) have one
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
