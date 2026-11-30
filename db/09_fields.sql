USE tracy_babe_ruth;

CREATE TABLE IF NOT EXISTS fields (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    field_type ENUM('game', 'practice') NOT NULL DEFAULT 'game',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO fields (name, field_type)
SELECT s.name, s.field_type
FROM (
    SELECT 'Field 1' AS name, 'game' AS field_type
    UNION ALL SELECT 'Field 2', 'game'
    UNION ALL SELECT 'Field 3', 'game'
    UNION ALL SELECT 'Field 4', 'game'
    UNION ALL SELECT 'Field 5', 'game'
) AS s
WHERE NOT EXISTS (
    SELECT 1 FROM fields AS f WHERE f.name = s.name
);
    