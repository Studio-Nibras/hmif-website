ALTER TABLE news_articles
  ADD COLUMN show_on_homepage BOOLEAN NOT NULL DEFAULT FALSE;

ALTER TABLE programs
  ADD COLUMN show_on_homepage BOOLEAN NOT NULL DEFAULT FALSE;

-- Preserve the current homepage behavior for existing records.
UPDATE news_articles SET show_on_homepage = TRUE;
UPDATE programs SET show_on_homepage = TRUE;
