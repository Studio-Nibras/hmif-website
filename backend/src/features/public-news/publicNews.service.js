const pool = require("../../config/database");

const ARTICLE_FIELDS = `
  a.id,
  a.title,
  a.slug,
  a.excerpt,
  a.cover_image,
  a.published_at,
  c.name AS category_name,
  c.slug AS category_slug,
  ad.name AS author_name
`;

async function getFeaturedIds() {
  const [rows] = await pool.execute(
    `SELECT id
     FROM news_articles
     WHERE status = 'published'
       AND published_at IS NOT NULL
     ORDER BY published_at DESC, id DESC
     LIMIT 2`,
  );

  return rows.map((row) => row.id);
}

async function getPublishedNews({
  page,
  limit,
  category = null,
  excludeFeatured = false,
  homepage = false,
}) {
  const offset = (page - 1) * limit;
  const conditions = ["a.status = 'published'", "a.published_at IS NOT NULL"];
  const params = [];

  if (category) {
    conditions.push("c.slug = ?");
    params.push(category);
  }
  if (homepage) {
    conditions.push("a.show_on_homepage = 1");
  }

  if (excludeFeatured && !category) {
    const featuredIds = await getFeaturedIds();

    if (featuredIds.length > 0) {
      conditions.push(`a.id NOT IN (${featuredIds.map(() => "?").join(", ")})`);
      params.push(...featuredIds);
    }
  }

  const whereClause = conditions.join(" AND ");

  const [countRows] = await pool.execute(
    `SELECT COUNT(*) AS total
     FROM news_articles a
     JOIN news_categories c ON c.id = a.category_id
     WHERE ${whereClause}`,
    params,
  );

  const [articles] = await pool.query(
    `SELECT ${ARTICLE_FIELDS}
     FROM news_articles a
     JOIN news_categories c ON c.id = a.category_id
     LEFT JOIN admins ad ON ad.id = a.admin_id
     WHERE ${whereClause}
     ORDER BY a.published_at DESC, a.id DESC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset],
  );

  return {
    articles,
    total: Number(countRows[0].total),
  };
}

async function getPublishedNewsCategories() {
  const [categories] = await pool.execute(
    `SELECT
       c.id,
       c.name,
       c.slug,
       COUNT(a.id) AS article_count
     FROM news_categories c
     LEFT JOIN news_articles a
       ON a.category_id = c.id
       AND a.status = 'published'
       AND a.published_at IS NOT NULL
     GROUP BY c.id, c.name, c.slug
     ORDER BY c.name ASC`,
  );

  return categories.map((category) => ({
    ...category,
    article_count: Number(category.article_count),
  }));
}

async function getFeaturedNews() {
  const [articles] = await pool.execute(
    `SELECT ${ARTICLE_FIELDS}
     FROM news_articles a
     JOIN news_categories c ON c.id = a.category_id
     LEFT JOIN admins ad ON ad.id = a.admin_id
     WHERE a.status = 'published'
       AND a.published_at IS NOT NULL
     ORDER BY a.published_at DESC, a.id DESC
     LIMIT 2`,
  );

  return articles;
}

async function getPublishedNewsBySlug(slug) {
  const [rows] = await pool.execute(
    `SELECT
       ${ARTICLE_FIELDS},
       a.category_id,
       a.content
     FROM news_articles a
     JOIN news_categories c ON c.id = a.category_id
     LEFT JOIN admins ad ON ad.id = a.admin_id
     WHERE a.slug = ?
       AND a.status = 'published'
       AND a.published_at IS NOT NULL
     LIMIT 1`,
    [slug],
  );

  const article = rows[0] || null;

  if (!article) {
    return null;
  }

  const [relatedArticles] = await pool.execute(
    `SELECT ${ARTICLE_FIELDS}
     FROM news_articles a
     JOIN news_categories c ON c.id = a.category_id
     LEFT JOIN admins ad ON ad.id = a.admin_id
     WHERE a.category_id = ?
       AND a.id != ?
       AND a.status = 'published'
       AND a.published_at IS NOT NULL
     ORDER BY a.published_at DESC, a.id DESC
     LIMIT 3`,
    [article.category_id, article.id],
  );

  const [programs] = await pool.execute(
    `SELECT
       p.id,
       p.name,
       p.slug,
       p.period,
       p.status,
       p.cover_image
     FROM program_news pn
     JOIN programs p ON p.id = pn.program_id
     WHERE pn.article_id = ?
       AND p.publication_status = 'published'
     ORDER BY p.display_order ASC, p.name ASC`,
    [article.id],
  );

  article.related_articles = relatedArticles;
  article.programs = programs;

  return article;
}

module.exports = {
  getPublishedNews,
  getPublishedNewsCategories,
  getFeaturedNews,
  getPublishedNewsBySlug,
};
