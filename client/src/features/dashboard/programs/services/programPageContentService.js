import { apiRequest } from "../../../../services/api";

export function getProgramPageContent() {
  return apiRequest("/admin/program-page-content");
}

export function createProgramStep(data) {
  return apiRequest("/admin/program-page-content/steps", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateProgramStep(id, data) {
  return apiRequest(`/admin/program-page-content/steps/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteProgramStep(id) {
  return apiRequest(`/admin/program-page-content/steps/${id}`, {
    method: "DELETE",
  });
}

export function createProgramFaq(data) {
  return apiRequest("/admin/program-page-content/faqs", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateProgramFaq(id, data) {
  return apiRequest(`/admin/program-page-content/faqs/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteProgramFaq(id) {
  return apiRequest(`/admin/program-page-content/faqs/${id}`, {
    method: "DELETE",
  });
}
