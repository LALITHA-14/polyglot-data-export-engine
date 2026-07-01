#!/bin/bash
set -e

echo "Creating table..."

psql -U user -d exports_db <<EOF
CREATE TABLE IF NOT EXISTS records (
    id BIGSERIAL PRIMARY KEY,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    name VARCHAR(255) NOT NULL,
    value DECIMAL(18,4) NOT NULL,
    metadata JSONB NOT NULL
);

-- IMPORTANT: fast bulk generation
INSERT INTO records (name, value, metadata)
SELECT
    'name_' || g,
    random() * 1000,
    jsonb_build_object('index', g, 'type', 'seed')
FROM generate_series(1, 1000000) g;
EOF

echo "DB seeded!"