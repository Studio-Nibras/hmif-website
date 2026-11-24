const express = require("express");
const requireAdmin = require("../../middleware/requireAdmin");
const controller = require("./programPageContent.controller");

const router = express.Router();

router.use(requireAdmin);

router.get("/", controller.getAdminContent);

router.post("/steps", controller.createStep);
router.put("/steps/:id", controller.updateStep);
router.delete("/steps/:id", controller.deleteStep);

router.post("/faqs", controller.createFaq);
router.put("/faqs/:id", controller.updateFaq);
router.delete("/faqs/:id", controller.deleteFaq);

module.exports = router;
