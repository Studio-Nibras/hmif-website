const express = require("express");
const requireAdmin = require("../../middleware/requireAdmin");
const controller = require("./activityLog.controller");

const router = express.Router();

router.use(requireAdmin);

router.get("/", controller.getActivityLogs);

module.exports = router;
