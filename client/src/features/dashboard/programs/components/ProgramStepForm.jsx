import { useState } from "react";

import { Button, Input, Modal, Textarea } from "../../../../components/ui";

const emptyForm = {
  title: "",
  description: "",
  display_order: "0",
  is_active: true,
};

export default function ProgramStepForm({
  initialData,
  onClose,
  onSave,
  saving = false,
}) {
  const [form, setForm] = useState(() => ({
    ...emptyForm,
    ...(initialData || {}),
    display_order: String(initialData?.display_order ?? 0),
    is_active:
      initialData?.is_active === undefined
        ? true
        : Boolean(initialData.is_active),
  }));

  const [error, setError] = useState("");

  function changeField(event) {
    const { name, value, type, checked } = event.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!form.title.trim() || !form.description.trim()) {
      setError("Judul dan deskripsi tahapan wajib diisi.");
      return;
    }

    const displayOrder = Number(form.display_order);

    if (!Number.isSafeInteger(displayOrder) || displayOrder < 0) {
      setError("Urutan tampilan harus berupa angka bulat minimal 0.");
      return;
    }

    try {
      await onSave(
        {
          title: form.title.trim(),
          description: form.description.trim(),
          display_order: displayOrder,
          is_active: form.is_active,
        },
        initialData?.id || null,
      );

      onClose();
    } catch {
      // Pesan error ditangani oleh parent melalui custom hook.
    }
  }

  return (
    <Modal
      open
      onClose={() => {
        if (!saving) onClose();
      }}
      title={initialData?.id ? "Edit Tahapan" : "Tambah Tahapan"}
      description="Kelola tahapan pelaksanaan program kerja yang ditampilkan pada halaman publik."
      size="lg"
      closeOnBackdrop={!saving}
      closeOnEscape={!saving}
    >
      <form onSubmit={handleSubmit}>
        {error && (
          <div
            role="alert"
            className="mb-5 rounded-xl bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        <div className="space-y-5">
          <Input
            label="Judul tahapan"
            name="title"
            value={form.title}
            onChange={changeField}
            maxLength={200}
            required
            placeholder="Contoh: Perencanaan Program"
          />

          <Textarea
            label="Deskripsi tahapan"
            name="description"
            value={form.description}
            onChange={changeField}
            rows={5}
            required
            placeholder="Jelaskan tahapan pelaksanaan program kerja..."
          />

          <Input
            label="Urutan tampilan"
            name="display_order"
            type="number"
            value={form.display_order}
            onChange={changeField}
            min="0"
            step="1"
          />

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50">
            <input
              type="checkbox"
              name="is_active"
              checked={form.is_active}
              onChange={changeField}
              disabled={saving}
              className="mt-1 h-4 w-4 accent-hmif-teal"
            />

            <span>
              <span className="block text-sm font-bold text-slate-700">
                Tampilkan tahapan
              </span>
              <span className="mt-1 block text-xs leading-5 text-slate-500">
                Tahapan aktif akan ditampilkan pada halaman publik Program
                Kerja.
              </span>
            </span>
          </label>
        </div>

        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
          <Button
            type="button"
            onClick={onClose}
            disabled={saving}
            variant="secondary"
          >
            Batal
          </Button>

          <Button type="submit" loading={saving}>
            {saving ? "Menyimpan..." : "Simpan Tahapan"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
