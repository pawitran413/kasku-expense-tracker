ALTER TABLE users
    ADD COLUMN monthly_budget NUMERIC(14, 2) CHECK (monthly_budget >= 0);