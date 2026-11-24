import { apiRequest } from "../../../services/api";

export function getPublicPrograms(page = 1, limit = 9) {
  return apiRequest(`/programs?page=${page}&limit=${limit}`);
}

export function getPublicProgramBySlug(slug) {
  return apiRequest(`/programs/${encodeURIComponent(slug)}`);
}

export function getPublicProgramPageContent() {
  return apiRequest("/programs/page-content");
}

export function getPublicProgramDocumentation(limit = 6) {
  return apiRequest(`/programs/documentation?limit=${limit}`);
}
