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
  const offset = (page - 1) * limit;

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

  const [rows] = await pool.execute(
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
    [...params, limit, offset],
  );

  const [countRows] = await pool.execute(
    `SELECT COUNT(*) AS total
     FROM activity_logs al
     ${whereClause}`,
    params,
  );

  return {
    data: rows,
    pagination: {
      page,
      limit,
      total: countRows[0].total,
      totalPages: Math.ceil(countRows[0].total / limit),
    },
  };
}

module.exports = {
  createActivityLog,
  getActivityLogs,
};
