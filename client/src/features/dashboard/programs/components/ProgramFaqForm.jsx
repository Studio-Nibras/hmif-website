import { useState } from "react";

import { Button, Input, Modal, Textarea } from "../../../../components/ui";

const emptyForm = {
  question: "",
  answer: "",
  display_order: "0",
  is_active: true,
};

export default function ProgramFaqForm({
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

    if (!form.question.trim() || !form.answer.trim()) {
      setError("Pertanyaan dan jawaban FAQ wajib diisi.");
      return;
    }

    if (form.question.trim().length > 500) {
      setError("Pertanyaan maksimal 500 karakter.");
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
          question: form.question.trim(),
          answer: form.answer.trim(),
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
      title={initialData?.id ? "Edit FAQ" : "Tambah FAQ"}
      description="Kelola pertanyaan dan jawaban yang sering ditanyakan pengunjung."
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
            label="Pertanyaan"
            name="question"
            value={form.question}
            onChange={changeField}
            maxLength={500}
            required
            placeholder="Masukkan pertanyaan yang sering diajukan"
          />

          <Textarea
            label="Jawaban"
            name="answer"
            value={form.answer}
            onChange={changeField}
            rows={5}
            required
            placeholder="Tuliskan jawaban untuk pertanyaan tersebut..."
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
                Tampilkan FAQ
              </span>
              <span className="mt-1 block text-xs leading-5 text-slate-500">
                FAQ aktif akan ditampilkan pada halaman publik Program Kerja.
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
            {saving ? "Menyimpan..." : "Simpan FAQ"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
