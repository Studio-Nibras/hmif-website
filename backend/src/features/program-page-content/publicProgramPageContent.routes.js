const express = require("express");
const controller = require("./programPageContent.controller");

const router = express.Router();

router.get("/", controller.getPublicContent);

module.exports = router;
