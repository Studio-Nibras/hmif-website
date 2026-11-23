import { apiRequest } from "../../../../services/api";

export async function getActivityLogs(filters = {}) {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, value);
    }
  });

  const query = params.toString();

  return apiRequest(`/admin/activity-logs${query ? `?${query}` : ""}`);
}
