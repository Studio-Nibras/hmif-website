import { useEffect, useState } from "react";

import {
  createProgramFaq,
  createProgramStep,
  deleteProgramFaq,
  deleteProgramStep,
  getProgramPageContent,
  updateProgramFaq,
  updateProgramStep,
} from "../services/programPageContentService";

export default function useProgramPageContent() {
  const [steps, setSteps] = useState([]);
  const [faqs, setFaqs] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadContent() {
      try {
        const result = await getProgramPageContent();

        if (!active) return;

        setSteps(result.steps || []);
        setFaqs(result.faqs || []);
        setError("");
      } catch (err) {
        if (active) {
          setError(err.message || "Gagal memuat konten halaman program.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadContent();

    return () => {
      active = false;
    };
  }, [refreshKey]);

  async function handleSaveStep(data, id = null) {
    setSaving(true);
    setError("");

    try {
      if (id) {
        await updateProgramStep(id, data);
        setNotice("Tahapan program berhasil diperbarui.");
      } else {
        await createProgramStep(data);
        setNotice("Tahapan program berhasil ditambahkan.");
      }

      setRefreshKey((current) => current + 1);
    } catch (err) {
      setError(err.message || "Gagal menyimpan tahapan program.");
      throw err;
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveFaq(data, id = null) {
    setSaving(true);
    setError("");

    try {
      if (id) {
        await updateProgramFaq(id, data);
        setNotice("FAQ berhasil diperbarui.");
      } else {
        await createProgramFaq(data);
        setNotice("FAQ berhasil ditambahkan.");
      }

      setRefreshKey((current) => current + 1);
    } catch (err) {
      setError(err.message || "Gagal menyimpan FAQ.");
      throw err;
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteStep(step) {
    const confirmed = window.confirm(
      `Hapus tahapan "${step.title}"? Tindakan ini tidak dapat dibatalkan.`,
    );

    if (!confirmed) return;

    setDeletingId(`step-${step.id}`);
    setError("");
    setNotice("");

    try {
      await deleteProgramStep(step.id);
      setNotice("Tahapan program berhasil dihapus.");
      setRefreshKey((current) => current + 1);
    } catch (err) {
      setError(err.message || "Gagal menghapus tahapan program.");
    } finally {
      setDeletingId(null);
    }
  }

  async function handleDeleteFaq(faq) {
    const confirmed = window.confirm(
      "Hapus FAQ ini? Tindakan ini tidak dapat dibatalkan.",
    );

    if (!confirmed) return;

    setDeletingId(`faq-${faq.id}`);
    setError("");
    setNotice("");

    try {
      await deleteProgramFaq(faq.id);
      setNotice("FAQ berhasil dihapus.");
      setRefreshKey((current) => current + 1);
    } catch (err) {
      setError(err.message || "Gagal menghapus FAQ.");
    } finally {
      setDeletingId(null);
    }
  }

  return {
    steps,
    faqs,
    loading,
    saving,
    deletingId,
    error,
    setError,
    notice,
    setNotice,
    handleSaveStep,
    handleSaveFaq,
    handleDeleteStep,
    handleDeleteFaq,
  };
}
