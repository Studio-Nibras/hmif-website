import { apiRequest } from "../../../services/api";

export function getPublicPrograms(page = 1, limit = 9, homepage = false) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });
  if (homepage) params.set("homepage", "1");
  return apiRequest(`/programs?${params.toString()}`);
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
