import { apiRequest } from "../../../../services/api";
import { getMembers } from "../../organization/services/organizationService";

export async function getOverviewStats() {
  const result = await apiRequest("/admin/overview/stats");

  if (!result.stats || typeof result.stats !== "object") {
    throw new Error("Respons statistik dashboard tidak valid.");
  }

  const reportedMemberCount = Number(result.stats.totalMembers);

  if (Number.isFinite(reportedMemberCount) && reportedMemberCount > 0) {
    return result;
  }

  const memberResult = await getMembers({ is_active: 1 });

  if (!Array.isArray(memberResult.members)) {
    throw new Error("Data anggota aktif tidak tersedia dari server.");
  }

  return {
    ...result,
    stats: {
      ...result.stats,
      totalMembers: memberResult.members.length,
    },
  };
}

export function getPublicationActivity() {
  return apiRequest("/admin/overview/publication-activity");
}
