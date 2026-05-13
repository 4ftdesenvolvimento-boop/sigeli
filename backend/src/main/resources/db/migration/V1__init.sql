-- V1: Initial schema placeholder
-- Schema evolution happens in subsequent migrations.
-- This migration only creates a sentinel table to verify Flyway connectivity.

CREATE TABLE IF NOT EXISTS schema_version_check (
    id          SERIAL PRIMARY KEY,
    applied_at  TIMESTAMP NOT NULL DEFAULT NOW()
);

INSERT INTO schema_version_check (applied_at) VALUES (NOW());
