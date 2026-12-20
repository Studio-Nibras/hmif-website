import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  FileText,
  Filter,
  FolderOpen,
  Image as ImageIcon,
  Newspaper,
  Pencil,
  Plus,
  Search,
  Tags,
  Trash2,
} from "lucide-react";
import { Button, Card, Input, Loading, Select } from "../../../components/ui";

import ArticleForm from "./components/ArticleForm";
import CategoryForm from "./components/CategoryForm";
import ArticleStatusBadge from "./components/ArticleStatusBadge";
import useNews from "./hooks/useNews";
import { formatDate } from "./utils/newsFormatters";
import { updateNewsHomepage } from "../newsService";

export default function NewsPage() {
  const [categoryFormOpen, setCategoryFormOpen] = useState(false);
  const {
    articles,
    setArticles,
    categories,
    pagination,
    searchInput,
    setSearchInput,
    search,
    status,
    setStatus,
    categoryId,
    setCategoryId,
    loading,
    error,
    setError,
    notice,
    setNotice,
    formData,
    formOpen,
    closeForm,
    deletingId,
    applySearch,
    changeFilter,
    changePage,
    openEdit,
    handleDelete,
    handleSaved,
    handleCategorySaved,
    openCreate,
  } = useNews();

  const hasActiveFilters = Boolean(search || status || categoryId);

  async function toggleHomepage(article) {
    const nextValue = !article.show_on_homepage;
    try {
      await updateNewsHomepage(article.id, nextValue);
      setArticles((current) =>
        current.map((item) =>
          item.id === article.id
            ? { ...item, show_on_homepage: nextValue ? 1 : 0 }
            : item,
        ),
      );
    } catch (err) {
      setError(err.message || "Gagal memperbarui tampilan homepage.");
    }
  }

  return (
    <section className="space-y-6">
      <header className="relative isolate overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-24 -z-10 size-72 rounded-full bg-hmif-cyan/10 blur-3xl" />
        <div className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-1 bg-gradient-to-b from-hmif-cyan via-hmif-teal to-hmif-teal-dark" />

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-hmif-teal/5 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-hmif-teal">
              <Newspaper aria-hidden="true" className="size-3.5" />
              Content studio
            </span>
            <h1 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-hmif-navy sm:text-3xl">
              Manajemen berita
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
              Atur artikel, kategori, dan publikasi HMIF UNIBA dalam satu
              tempat.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              onClick={() => setCategoryFormOpen(true)}
              className="gap-2"
            >
              <Tags aria-hidden="true" className="size-4" />
              Tambah kategori
            </Button>
            <Button type="button" onClick={openCreate} className="gap-2">
              <Plus aria-hidden="true" className="size-4" />
              Tambah berita
            </Button>
          </div>
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Berita ditemukan",
            value: pagination.total,
            detail: hasActiveFilters ? "Sesuai filter aktif" : "Semua berita",
            icon: FileText,
            color: "bg-sky-50 text-sky-700",
          },
          {
            label: "Ditampilkan",
            value: articles.length,
            detail: `Maks. ${pagination.limit} berita per halaman`,
            icon: Newspaper,
            color: "bg-violet-50 text-violet-700",
          },
          {
            label: "Kategori",
            value: categories.length,
            detail: "Siap digunakan pada berita",
            icon: FolderOpen,
            color: "bg-emerald-50 text-emerald-700",
          },
          {
            label: "Halaman aktif",
            value: pagination.totalPages ? pagination.page : 0,
            detail: `dari ${Math.max(1, pagination.totalPages)} halaman`,
            icon: CalendarDays,
            color: "bg-amber-50 text-amber-700",
          },
        ].map(({ label, value, detail, icon: Icon, color }) => (
          <Card
            key={label}
            className="rounded-2xl border-slate-200/80 p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-500">{label}</p>
                <p className="mt-2 text-2xl font-extrabold tracking-tight text-hmif-navy">
                  {value}
                </p>
              </div>
              <span
                className={`grid size-10 place-items-center rounded-xl ${color}`}
              >
                <Icon aria-hidden="true" className="size-[18px]" />
              </span>
            </div>
            <p className="mt-3 text-xs text-slate-400">{detail}</p>
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden rounded-3xl border-slate-200/80 p-0 shadow-sm">
        <div className="flex flex-col gap-2 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="font-heading text-base font-extrabold text-hmif-navy">
              Daftar berita
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Cari artikel dan kelola status publikasinya.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-500">
            <span className="size-1.5 rounded-full bg-hmif-teal" />
            {pagination.total} hasil
          </span>
        </div>

        <div className="p-5 sm:p-6">
          <form
            onSubmit={applySearch}
            className="mb-5 grid gap-3 lg:grid-cols-[minmax(220px,1fr)_200px_180px_auto]"
          >
            <Input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Cari judul atau ringkasan..."
              aria-label="Cari berita"
              className="min-w-0"
            />

            <Select
              value={categoryId}
              onChange={(event) =>
                changeFilter(setCategoryId, event.target.value)
              }
              aria-label="Filter kategori"
              placeholder="Semua kategori"
              options={categories.map((category) => ({
                value: category.id,
                label: category.name,
              }))}
            />

            <Select
              value={status}
              onChange={(event) => changeFilter(setStatus, event.target.value)}
              aria-label="Filter status"
              placeholder="Semua status"
              options={[
                { value: "draft", label: "Draft" },
                { value: "published", label: "Terbit" },
              ]}
            />

            <Button type="submit" className="gap-2">
              <Search aria-hidden="true" className="size-4" />
              Cari berita
            </Button>
          </form>

          {(notice || error) && (
            <div className="mb-4 space-y-3">
              {notice && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                  <span>{notice}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setNotice("")}
                    aria-label="Tutup pesan"
                    className="px-2 text-lg"
                  >
                    ×
                  </Button>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="flex items-center justify-between gap-3 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  <span>{error}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setError("")}
                    aria-label="Tutup pesan"
                    className="px-2 text-lg"
                  >
                    ×
                  </Button>
                </div>
              )}
            </div>
          )}

          <div className="overflow-x-auto rounded-2xl border border-slate-100">
            <table className="w-full min-w-[800px] border-collapse text-left">
              <thead className="bg-slate-50/80">
                <tr className="text-[11px] uppercase tracking-wider text-slate-400">
                  <th scope="col" className="px-4 py-3.5 font-bold">
                    Berita
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-bold">
                    Kategori
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-bold">
                    Status
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-center font-bold">
                    Homepage
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-bold">
                    Tanggal
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-right font-bold">
                    Aksi
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-16 text-center">
                      <Loading
                        size="sm"
                        label="Memuat berita..."
                        className="justify-center py-0"
                      />
                    </td>
                  </tr>
                ) : articles.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-16 text-center">
                      <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-slate-50 text-slate-400">
                        {hasActiveFilters ? (
                          <Filter aria-hidden="true" className="size-5" />
                        ) : (
                          <Newspaper aria-hidden="true" className="size-5" />
                        )}
                      </span>
                      <p className="mt-4 font-bold text-hmif-navy">
                        {hasActiveFilters
                          ? "Berita tidak ditemukan"
                          : "Belum ada berita"}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">
                        {hasActiveFilters
                          ? "Coba ubah kata kunci atau filter yang digunakan."
                          : "Tambahkan berita pertama untuk mulai mengisi halaman ini."}
                      </p>
                    </td>
                  </tr>
                ) : (
                  articles.map((article) => (
                    <tr
                      key={article.id}
                      className="transition-colors hover:bg-slate-50/70"
                    >
                      <td className="max-w-md px-4 py-4">
                        <div className="flex items-center gap-3">
                          {article.cover_image ? (
                            <img
                              src={article.cover_image}
                              alt=""
                              loading="lazy"
                              className="size-12 shrink-0 rounded-xl bg-slate-100 object-cover"
                            />
                          ) : (
                            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-400">
                              <ImageIcon
                                aria-hidden="true"
                                className="size-5"
                              />
                            </span>
                          )}
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-hmif-navy">
                              {article.title}
                            </p>
                            <p className="mt-1 truncate text-xs text-slate-400">
                              /{article.slug}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <span className="inline-flex rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-600">
                          {article.category_name || "Tanpa kategori"}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <ArticleStatusBadge status={article.status} />
                      </td>

                      <td className="px-4 py-4 text-center">
                        <input
                          type="checkbox"
                          checked={Boolean(article.show_on_homepage)}
                          onChange={() => toggleHomepage(article)}
                          aria-label={`Tampilkan ${article.title} di homepage`}
                          className="size-4 accent-hmif-teal"
                        />
                      </td>

                      <td className="whitespace-nowrap px-4 py-4 text-xs text-slate-500">
                        {formatDate(article.published_at || article.created_at)}
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex justify-end gap-2">
                          <Button
                            type="button"
                            onClick={() => openEdit(article.id)}
                            variant="secondary"
                            size="sm"
                            className="min-h-9 gap-1.5 rounded-lg px-3 text-xs"
                          >
                            <Pencil aria-hidden="true" className="size-3.5" />
                            Edit
                          </Button>
                          <Button
                            type="button"
                            onClick={() => handleDelete(article)}
                            loading={deletingId === article.id}
                            variant="danger"
                            size="sm"
                            aria-label={`Hapus berita ${article.title}`}
                            className="min-h-9 gap-1.5 rounded-lg px-3 text-xs"
                          >
                            <Trash2 aria-hidden="true" className="size-3.5" />
                            Hapus
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500">
              Menampilkan{" "}
              <span className="font-semibold text-slate-700">
                {articles.length}
              </span>{" "}
              dari{" "}
              <span className="font-semibold text-slate-700">
                {pagination.total}
              </span>{" "}
              berita
            </p>

            <nav
              aria-label="Navigasi halaman berita"
              className="flex items-center gap-2"
            >
              <Button
                type="button"
                disabled={pagination.page <= 1 || loading}
                onClick={() => changePage(pagination.page - 1)}
                variant="secondary"
                size="sm"
                className="gap-1.5 rounded-lg text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft aria-hidden="true" className="size-3.5" />
                Sebelumnya
              </Button>

              <span className="min-w-16 text-center text-xs font-semibold text-slate-500">
                {pagination.totalPages ? pagination.page : 0} /{" "}
                {Math.max(1, pagination.totalPages)}
              </span>

              <Button
                type="button"
                disabled={
                  pagination.page >= pagination.totalPages ||
                  loading ||
                  pagination.totalPages === 0
                }
                onClick={() => changePage(pagination.page + 1)}
                variant="secondary"
                size="sm"
                className="gap-1.5 rounded-lg text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Berikutnya
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Button>
            </nav>
          </div>
        </div>
      </Card>

      {formOpen && (
        <ArticleForm
          initialData={formData}
          categories={categories}
          onClose={closeForm}
          onSaved={handleSaved}
        />
      )}
      {categoryFormOpen && (
        <CategoryForm
          onClose={() => setCategoryFormOpen(false)}
          onSaved={handleCategorySaved}
        />
      )}
    </section>
  );
}
