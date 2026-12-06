import {
  ClipboardList,
  FileClock,
  Send,
  UsersRound,
} from "lucide-react";

export const contentStats = [
  {
    key: "totalMembers",
    label: "Anggota aktif",
    detail: "Pengurus aktif terdaftar",
    icon: UsersRound,
    color: "bg-sky-50 text-sky-700",
  },
  {
    key: "totalPublished",
    label: "Publikasi",
    detail: "Berita dan program yang terbit",
    icon: Send,
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    key: "totalPrograms",
    label: "Program kerja",
    detail: "Program dan kegiatan",
    icon: ClipboardList,
    color: "bg-violet-50 text-violet-700",
  },
  {
    key: "totalDraft",
    label: "Draft",
    detail: "Konten belum diterbitkan",
    icon: FileClock,
    color: "bg-amber-50 text-amber-700",
  },
];

export const nextSteps = [
  {
    number: "01",
    title: "Bangun modul berita",
    detail: "Tambah, edit, dan kelola publikasi.",
  },
  {
    number: "02",
    title: "Kelola program kerja",
    detail: "Simpan informasi kegiatan HMIF.",
  },
  {
    number: "03",
    title: "Atur website publik",
    detail: "Kelola hero, CTA, dan informasi utama.",
  },
];
