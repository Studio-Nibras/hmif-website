const activityLogService = require("./activityLog.service");

async function getActivityLogs(req, res, next) {
  try {
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, Number.parseInt(req.query.limit, 10) || 20),
    );

    const { action, entityType } = req.query;

    const result = await activityLogService.getActivityLogs({
      page,
      limit,
      action: action || null,
      entityType: entityType || null,
    });

    return res.json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getActivityLogs,
};
