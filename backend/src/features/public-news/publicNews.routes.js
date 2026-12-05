const express = require("express");
const publicNewsController = require("./publicNews.controller");

const router = express.Router();

router.get("/categories", publicNewsController.getCategories);
router.get("/featured", publicNewsController.getFeaturedNews);
router.get("/", publicNewsController.getNews);
router.get("/:slug", publicNewsController.getNewsBySlug);

module.exports = router;
