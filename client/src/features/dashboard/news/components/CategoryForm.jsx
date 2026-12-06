import { useState } from "react";
import { Button, Input, Modal } from "../../../../components/ui";

export default function CategoryForm({ onClose, onSaved }) {
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = name.trim();

    if (!trimmedName) {
      setError("Nama kategori wajib diisi.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await onSaved(trimmedName);
      onClose();
    } catch (err) {
      setError(err.message || "Kategori gagal ditambahkan.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      open
      onClose={() => {
        if (!saving) onClose();
      }}
      title="Tambah kategori"
      description="Buat kategori untuk mengelompokkan berita."
      size="sm"
      closeOnBackdrop={!saving}
      closeOnEscape={!saving}
    >
      <form onSubmit={handleSubmit}>
        {error && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        <Input
          label="Nama kategori"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={100}
          required
          autoFocus
          placeholder="Contoh: Kegiatan"
          helperText="URL kategori dibuat otomatis dari nama ini."
        />

        <div className="mt-6 flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="secondary"
            disabled={saving}
            onClick={onClose}
          >
            Batal
          </Button>
          <Button type="submit" loading={saving}>
            {saving ? "Menyimpan..." : "Simpan kategori"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
