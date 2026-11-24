const MAX_TITLE_LENGTH = 200;
const MAX_QUESTION_LENGTH = 500;

function createValidationError(message) {
  const error = new Error(message);
  error.status = 400;
  return error;
}

function validateId(value) {
  const id = Number(value);

  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function validateStep(body = {}) {
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const description =
    typeof body.description === "string" ? body.description.trim() : "";

  const displayOrder = Number(body.display_order ?? 0);
  const isActive = body.is_active ?? true;

  if (!title || title.length > MAX_TITLE_LENGTH) {
    throw createValidationError(
      `Judul tahapan wajib diisi dan maksimal ${MAX_TITLE_LENGTH} karakter.`,
    );
  }

  if (!description) {
    throw createValidationError("Deskripsi tahapan wajib diisi.");
  }

  if (!Number.isSafeInteger(displayOrder) || displayOrder < 0) {
    throw createValidationError("Urutan tahapan tidak valid.");
  }

  if (typeof isActive !== "boolean") {
    throw createValidationError("Status tahapan tidak valid.");
  }

  return { title, description, displayOrder, isActive };
}

function validateFaq(body = {}) {
  const question =
    typeof body.question === "string" ? body.question.trim() : "";
  const answer = typeof body.answer === "string" ? body.answer.trim() : "";

  const displayOrder = Number(body.display_order ?? 0);
  const isActive = body.is_active ?? true;

  if (!question || question.length > MAX_QUESTION_LENGTH) {
    throw createValidationError(
      `Pertanyaan wajib diisi dan maksimal ${MAX_QUESTION_LENGTH} karakter.`,
    );
  }

  if (!answer) {
    throw createValidationError("Jawaban FAQ wajib diisi.");
  }

  if (!Number.isSafeInteger(displayOrder) || displayOrder < 0) {
    throw createValidationError("Urutan FAQ tidak valid.");
  }

  if (typeof isActive !== "boolean") {
    throw createValidationError("Status FAQ tidak valid.");
  }

  return { question, answer, displayOrder, isActive };
}

module.exports = {
  validateId,
  validateStep,
  validateFaq,
};
