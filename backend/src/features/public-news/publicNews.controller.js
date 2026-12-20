const publicNewsService = require("./publicNews.service");

async function getNews(req, res, next) {
  try {
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);

    const limit = Math.min(
      20,
      Math.max(1, Number.parseInt(req.query.limit, 10) || 9),
    );

    const category =
      typeof req.query.category === "string" && req.query.category.trim()
        ? req.query.category.trim()
        : null;

    const excludeFeatured = req.query.exclude_featured === "1";
    const homepage = req.query.homepage === "1";

    const { articles, total } = await publicNewsService.getPublishedNews({
      page,
      limit,
      category,
      excludeFeatured,
      homepage,
    });

    res.json({
      success: true,
      articles,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      filters: {
        category,
      },
    });
  } catch (error) {
    next(error);
  }
}

async function getCategories(req, res, next) {
  try {
    const categories = await publicNewsService.getPublishedNewsCategories();

    res.json({
      success: true,
      categories,
    });
  } catch (error) {
    next(error);
  }
}

async function getFeaturedNews(req, res, next) {
  try {
    const articles = await publicNewsService.getFeaturedNews();

    res.json({
      success: true,
      articles,
    });
  } catch (error) {
    next(error);
  }
}

async function getNewsBySlug(req, res, next) {
  try {
    const article = await publicNewsService.getPublishedNewsBySlug(
      req.params.slug,
    );

    if (!article) {
      return res.status(404).json({
        success: false,
        message: "Berita tidak ditemukan",
      });
    }

    res.json({
      success: true,
      article,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getNews,
  getCategories,
  getFeaturedNews,
  getNewsBySlug,
};
