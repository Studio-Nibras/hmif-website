const service = require("./programPageContent.service");

const {
  validateId,
  validateStep,
  validateFaq,
} = require("./programPageContent.validation");

async function getPublicContent(req, res, next) {
  try {
    const content = await service.getContent();

    return res.json({
      success: true,
      ...content,
    });
  } catch (error) {
    next(error);
  }
}

async function getAdminContent(req, res, next) {
  try {
    const content = await service.getContent({ includeInactive: true });

    return res.json({
      success: true,
      ...content,
    });
  } catch (error) {
    next(error);
  }
}

function createHandlers(type, validator, label) {
  return {
    create: async (req, res, next) => {
      try {
        const data = validator(req.body || {});
        const result = await service.createItem(
          type,
          data,
          req.session.admin.id,
        );

        return res.status(201).json({
          success: true,
          message: `${label} berhasil ditambahkan.`,
          id: result.id,
        });
      } catch (error) {
        next(error);
      }
    },

    update: async (req, res, next) => {
      try {
        const id = validateId(req.params.id);

        if (!id) {
          return res.status(400).json({
            success: false,
            message: "ID tidak valid.",
          });
        }

        const data = validator(req.body || {});
        const updated = await service.updateItem(
          type,
          id,
          data,
          req.session.admin.id,
        );

        if (!updated) {
          return res.status(404).json({
            success: false,
            message: `${label} tidak ditemukan.`,
          });
        }

        return res.json({
          success: true,
          message: `${label} berhasil diperbarui.`,
        });
      } catch (error) {
        next(error);
      }
    },

    delete: async (req, res, next) => {
      try {
        const id = validateId(req.params.id);

        if (!id) {
          return res.status(400).json({
            success: false,
            message: "ID tidak valid.",
          });
        }

        const deleted = await service.deleteItem(
          type,
          id,
          req.session.admin.id,
        );

        if (!deleted) {
          return res.status(404).json({
            success: false,
            message: `${label} tidak ditemukan.`,
          });
        }

        return res.json({
          success: true,
          message: `${label} berhasil dihapus.`,
        });
      } catch (error) {
        next(error);
      }
    },
  };
}

const stepHandlers = createHandlers(
  "steps",
  validateStep,
  "Tahapan program kerja",
);

const faqHandlers = createHandlers("faqs", validateFaq, "FAQ");

module.exports = {
  getPublicContent,
  getAdminContent,
  createStep: stepHandlers.create,
  updateStep: stepHandlers.update,
  deleteStep: stepHandlers.delete,
  createFaq: faqHandlers.create,
  updateFaq: faqHandlers.update,
  deleteFaq: faqHandlers.delete,
};
