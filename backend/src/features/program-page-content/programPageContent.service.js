const pool = require("../../config/database");
const { createActivityLog } = require("../activity-log/activityLog.service");

const TABLES = {
  steps: {
    name: "program_page_steps",
    entityType: "program_page_steps",
    label: "Tahapan program kerja",
    field: "title",
  },
  faqs: {
    name: "program_page_faqs",
    entityType: "program_page_faqs",
    label: "FAQ program kerja",
    field: "question",
  },
};

async function getContent({ includeInactive = false } = {}) {
  const condition = includeInactive ? "" : "WHERE is_active = TRUE";

  const [steps] = await pool.execute(
    `SELECT id, title, description, display_order, is_active,
            created_at, updated_at
     FROM program_page_steps
     ${condition}
     ORDER BY display_order ASC, id ASC`,
  );

  const [faqs] = await pool.execute(
    `SELECT id, question, answer, display_order, is_active,
            created_at, updated_at
     FROM program_page_faqs
     ${condition}
     ORDER BY display_order ASC, id ASC`,
  );

  return { steps, faqs };
}

async function createItem(type, data, adminId) {
  const config = TABLES[type];
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [result] =
      type === "steps"
        ? await connection.execute(
            `INSERT INTO ${config.name}
             (title, description, display_order, is_active)
             VALUES (?, ?, ?, ?)`,
            [data.title, data.description, data.displayOrder, data.isActive],
          )
        : await connection.execute(
            `INSERT INTO ${config.name}
             (question, answer, display_order, is_active)
             VALUES (?, ?, ?, ?)`,
            [data.question, data.answer, data.displayOrder, data.isActive],
          );

    await createActivityLog({
      adminId,
      action: `program_page_${type === "steps" ? "step" : "faq"}.create`,
      entityType: config.entityType,
      entityId: result.insertId,
      metadata: {
        [config.field]: data[config.field],
      },
      executor: connection,
    });

    await connection.commit();

    return { id: result.insertId };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

async function updateItem(type, id, data, adminId) {
  const config = TABLES[type];
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [existingRows] = await connection.execute(
      `SELECT id, ${config.field}
       FROM ${config.name}
       WHERE id = ?
       LIMIT 1
       FOR UPDATE`,
      [id],
    );

    if (!existingRows.length) {
      await connection.rollback();
      return false;
    }

    if (type === "steps") {
      await connection.execute(
        `UPDATE ${config.name}
         SET title = ?, description = ?, display_order = ?, is_active = ?
         WHERE id = ?`,
        [data.title, data.description, data.displayOrder, data.isActive, id],
      );
    } else {
      await connection.execute(
        `UPDATE ${config.name}
         SET question = ?, answer = ?, display_order = ?, is_active = ?
         WHERE id = ?`,
        [data.question, data.answer, data.displayOrder, data.isActive, id],
      );
    }

    await createActivityLog({
      adminId,
      action: `program_page_${type === "steps" ? "step" : "faq"}.update`,
      entityType: config.entityType,
      entityId: id,
      metadata: {
        before: existingRows[0][config.field],
        after: data[config.field],
      },
      executor: connection,
    });

    await connection.commit();

    return true;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

async function deleteItem(type, id, adminId) {
  const config = TABLES[type];
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [existingRows] = await connection.execute(
      `SELECT id, ${config.field}
       FROM ${config.name}
       WHERE id = ?
       LIMIT 1
       FOR UPDATE`,
      [id],
    );

    if (!existingRows.length) {
      await connection.rollback();
      return false;
    }

    await connection.execute(
      `DELETE FROM ${config.name}
       WHERE id = ?`,
      [id],
    );

    await createActivityLog({
      adminId,
      action: `program_page_${type === "steps" ? "step" : "faq"}.delete`,
      entityType: config.entityType,
      entityId: id,
      metadata: {
        [config.field]: existingRows[0][config.field],
      },
      executor: connection,
    });

    await connection.commit();

    return true;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

module.exports = {
  getContent,
  createItem,
  updateItem,
  deleteItem,
};
