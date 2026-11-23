import { useCallback, useEffect, useState } from "react";
import { getActivityLogs } from "../services/activityLogService";

export default function useActivityLog() {
  const [activities, setActivities] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  });

  const [action, setAction] = useState("");
  const [entityType, setEntityType] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadActivities() {
      try {
        const result = await getActivityLogs({
          page: 1,
          limit: 20,
          action,
          entityType,
        });

        if (cancelled) return;

        setActivities(result.data || []);
        setPagination(result.pagination);
        setError("");
      } catch (err) {
        if (cancelled) return;
        setError(err.message || "Gagal memuat aktivitas.");
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadActivities();

    return () => {
      cancelled = true;
    };
  }, [action, entityType]);

  const fetchActivities = useCallback(
    async (page = 1) => {
      setLoading(true);
      setError("");

      try {
        const result = await getActivityLogs({
          page,
          limit: pagination.limit,
          action,
          entityType,
        });

        setActivities(result.data || []);
        setPagination(result.pagination);
      } catch (err) {
        setError(err.message || "Gagal memuat aktivitas.");
      } finally {
        setLoading(false);
      }
    },
    [pagination.limit, action, entityType],
  );

  function changePage(page) {
    if (page < 1 || page > pagination.totalPages) return;
    fetchActivities(page);
  }

  return {
    activities,
    pagination,
    action,
    setAction,
    entityType,
    setEntityType,
    loading,
    error,
    setError,
    changePage,
    refresh: () => fetchActivities(pagination.page),
  };
}
