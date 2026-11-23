import { apiRequest } from "../../../services/api";

export function getPublicOrganization() {
  return apiRequest("/organization");
}
