import { useState } from "react";

import { Badge, Button, Card, Loading } from "../../../../components/ui";

import ProgramStepForm from "./ProgramStepForm";
import ProgramFaqForm from "./ProgramFaqForm";
import useProgramPageContent from "../hooks/useProgramPageContent";

function StatusBadge({ active }) {
  return (
    <Badge variant={active ? "success" : "secondary"}>
      {active ? "Aktif" : "Nonaktif"}
    </Badge>
  );
}

function EmptyState({ message }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-200 px-5 py-10 text-center">
      <p className="text-sm text-slate-500">{message}</p>
    </div>
  );
}

export default function ProgramContentTab() {
  const {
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
  } = useProgramPageContent();

  const [stepForm, setStepForm] = useState(null);
  const [faqForm, setFaqForm] = useState(null);

  function openStepForm(step = null) {
    setError("");
    setNotice("");
    setStepForm(step || {});
  }

  function openFaqForm(faq = null) {
    setError("");
    setNotice("");
    setFaqForm(faq || {});
  }

  return (
    <div className="space-y-6">
      {notice && (
        <div
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
        >
          {notice}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setError("")}
            className="font-bold"
            aria-label="Tutup pesan error"
          >
            ×
          </button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <p className="text-sm font-medium text-slate-500">Total tahapan</p>
          <p className="mt-2 text-3xl font-extrabold text-hmif-navy">
            {steps.length}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {steps.filter((step) => Boolean(step.is_active)).length} tahapan
            aktif
          </p>
        </Card>

        <Card>
          <p className="text-sm font-medium text-slate-500">Total FAQ</p>
          <p className="mt-2 text-3xl font-extrabold text-hmif-navy">
            {faqs.length}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {faqs.filter((faq) => Boolean(faq.is_active)).length} FAQ aktif
          </p>
        </Card>
      </div>

      <Card>
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-extrabold text-hmif-navy">
              Tahapan Program Kerja
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Atur tahapan yang akan ditampilkan pada halaman Program Kerja.
            </p>
          </div>

          <Button onClick={() => openStepForm()}>+ Tambah Tahapan</Button>
        </div>

        {loading ? (
          <Loading />
        ) : steps.length === 0 ? (
          <EmptyState message="Belum ada tahapan program kerja." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
                  <th className="px-4 py-3">Urutan</th>
                  <th className="px-4 py-3">Tahapan</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {steps.map((step) => (
                  <tr key={step.id} className="align-top">
                    <td className="px-4 py-4 text-slate-500">
                      {step.display_order}
                    </td>

                    <td className="max-w-md px-4 py-4">
                      <p className="font-bold text-hmif-navy">{step.title}</p>
                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">
                        {step.description}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <StatusBadge active={Boolean(step.is_active)} />
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => openStepForm(step)}
                        >
                          Edit
                        </Button>

                        <Button
                          size="sm"
                          variant="danger"
                          disabled={Boolean(deletingId)}
                          loading={deletingId === `step-${step.id}`}
                          onClick={() => handleDeleteStep(step)}
                        >
                          Hapus
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card>
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-extrabold text-hmif-navy">
              Frequently Asked Questions
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Kelola pertanyaan dan jawaban untuk pengunjung website.
            </p>
          </div>

          <Button onClick={() => openFaqForm()}>+ Tambah FAQ</Button>
        </div>

        {loading ? (
          <Loading />
        ) : faqs.length === 0 ? (
          <EmptyState message="Belum ada FAQ program kerja." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
                  <th className="px-4 py-3">Urutan</th>
                  <th className="px-4 py-3">Pertanyaan & Jawaban</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {faqs.map((faq) => (
                  <tr key={faq.id} className="align-top">
                    <td className="px-4 py-4 text-slate-500">
                      {faq.display_order}
                    </td>

                    <td className="max-w-md px-4 py-4">
                      <p className="font-bold text-hmif-navy">{faq.question}</p>
                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">
                        {faq.answer}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <StatusBadge active={Boolean(faq.is_active)} />
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => openFaqForm(faq)}
                        >
                          Edit
                        </Button>

                        <Button
                          size="sm"
                          variant="danger"
                          disabled={Boolean(deletingId)}
                          loading={deletingId === `faq-${faq.id}`}
                          onClick={() => handleDeleteFaq(faq)}
                        >
                          Hapus
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {stepForm && (
        <ProgramStepForm
          initialData={stepForm.id ? stepForm : null}
          onClose={() => setStepForm(null)}
          onSave={handleSaveStep}
          saving={saving}
        />
      )}

      {faqForm && (
        <ProgramFaqForm
          initialData={faqForm.id ? faqForm : null}
          onClose={() => setFaqForm(null)}
          onSave={handleSaveFaq}
          saving={saving}
        />
      )}
    </div>
  );
}
