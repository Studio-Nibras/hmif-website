const pool = require("../../config/database");

async function createActivityLog({
  adminId = null,
  action,
  entityType = null,
  entityId = null,
  metadata = null,
  executor = pool,
}) {
  if (!action) {
    throw new Error("Activity action is required");
  }

  const [result] = await executor.execute(
    `INSERT INTO activity_logs
      (admin_id, action, entity_type, entity_id, metadata)
     VALUES (?, ?, ?, ?, ?)`,
    [
      adminId,
      action,
      entityType,
      entityId,
      metadata === null ? null : JSON.stringify(metadata),
    ],
  );

  return result.insertId;
}

async function getActivityLogs({
  page = 1,
  limit = 20,
  action = null,
  entityType = null,
} = {}) {
  const safePage = Math.max(1, Math.trunc(Number(page) || 1));
  const safeLimit = Math.max(1, Math.trunc(Number(limit) || 20));
  const offset = (safePage - 1) * safeLimit;

  const conditions = [];
  const params = [];

  if (action) {
    conditions.push("al.action = ?");
    params.push(action);
  }

  if (entityType) {
    conditions.push("al.entity_type = ?");
    params.push(entityType);
  }

  const whereClause = conditions.length
    ? `WHERE ${conditions.join(" AND ")}`
    : "";

  const [rows] = await pool.query(
    `SELECT
       al.id,
       al.admin_id,
       a.name AS admin_name,
       al.action,
       al.entity_type,
       al.entity_id,
       al.metadata,
       al.created_at
     FROM activity_logs al
     LEFT JOIN admins a ON a.id = al.admin_id
     ${whereClause}
     ORDER BY al.created_at DESC, al.id DESC
     LIMIT ? OFFSET ?`,
    [...params, safeLimit, offset],
  );

  const [countRows] = await pool.execute(
    `SELECT COUNT(*) AS total
     FROM activity_logs al
     ${whereClause}`,
    params,
  );

  const total = Number(countRows[0].total);

  return {
    data: rows,
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages: Math.ceil(total / safeLimit),
    },
  };
}

module.exports = {
  createActivityLog,
  getActivityLogs,
};
