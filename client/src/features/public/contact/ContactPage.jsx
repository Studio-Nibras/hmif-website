import { useState } from "react";
import usePublicSettings from "../settings/usePublicSettings";

const socialPlatforms = [
  { key: "instagram", label: "Instagram", icon: "◎" },
  { key: "facebook", label: "Facebook", icon: "f" },
  { key: "youtube", label: "YouTube", icon: "▶" },
  { key: "tiktok", label: "TikTok", icon: "♪" },
  { key: "linkedin", label: "LinkedIn", icon: "in" },
];

function ContactInfo({ icon, title, children }) {
  return (
    <div className="flex gap-4">
      <div className="grid size-10 shrink-0 place-items-center rounded-full bg-hmif-teal/10 text-lg text-hmif-teal">
        {icon}
      </div>

      <div className="min-w-0">
        <h3 className="text-sm font-bold text-hmif-navy">{title}</h3>

        <div className="mt-1 text-sm leading-7 text-slate-500">{children}</div>
      </div>
    </div>
  );
}

function FormField({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  required = true,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-semibold text-hmif-navy"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="h-12 w-full rounded-full border border-slate-200 bg-white px-5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-hmif-teal focus:ring-4 focus:ring-hmif-teal/10"
      />
    </div>
  );
}

export default function ContactPage() {
  const { settings, loading } = usePublicSettings();

  const contact = settings?.contact || {};
  const social = settings?.social || {};

  const availableSocials = socialPlatforms.filter(
    (platform) => social[platform.key],
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const recipient = contact.email || "";

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!recipient) return;

    const subject = `[Kontak HMIF] ${form.subject}`;

    const body = [
      "Halo HMIF UNIBA,",
      "",
      "Saya ingin menghubungi HMIF melalui website.",
      "",
      `Nama: ${form.name}`,
      `Email: ${form.email}`,
      "",
      "Pesan:",
      form.message,
      "",
      "Terima kasih.",
    ].join("\n");

    const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
  }

  return (
    <main className="min-h-screen bg-hmif-surface px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white shadow-sm">
          {/* Hero */}
          <section className="px-6 pb-12 pt-10 sm:px-10 sm:pb-16 sm:pt-14 lg:px-14 lg:pt-16">
            <p className="mb-5 text-xs font-extrabold uppercase tracking-[0.2em] text-hmif-teal">
              Hubungi Kami
            </p>

            <h1 className="max-w-3xl font-heading text-4xl font-extrabold leading-[1.15] tracking-tight text-hmif-navy sm:text-5xl lg:text-[3.5rem]">
              Ada yang ingin kamu diskusikan? Mari terhubung.
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
              Kami terbuka untuk pertanyaan, ide, maupun peluang kolaborasi.
              Jangan ragu untuk menghubungi HMIF UNIBA.
            </p>

            <a
              href="#contact-form"
              className="mt-8 inline-flex items-center gap-4 rounded-full bg-hmif-navy py-2 pl-6 pr-2 text-sm font-bold text-white transition hover:bg-hmif-teal"
            >
              Kirim Pesan
              <span className="grid size-9 place-items-center rounded-full bg-white text-lg text-hmif-navy">
                →
              </span>
            </a>
          </section>

          {/* Contact content */}
          <section className="grid gap-12 border-t border-slate-100 px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-2 lg:gap-20 lg:px-14">
            {/* Left column */}
            <div className="max-w-md">
              <h2 className="font-heading text-xl font-extrabold text-hmif-navy">
                Mari berbincang
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Punya pertanyaan seputar organisasi, kegiatan, atau ingin
                menjalin kerja sama? Tim HMIF siap membantu.
              </p>

              <div className="my-8 border-t border-slate-200" />

              {loading ? (
                <p className="text-sm text-slate-400">
                  Memuat informasi kontak...
                </p>
              ) : (
                <div className="space-y-7">
                  {contact.email && (
                    <ContactInfo icon="✉" title="Email">
                      <a
                        href={`mailto:${contact.email}`}
                        className="break-all transition hover:text-hmif-teal"
                      >
                        {contact.email}
                      </a>
                    </ContactInfo>
                  )}

                  {contact.phone && (
                    <ContactInfo icon="☎" title="Telepon">
                      <a
                        href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                        className="transition hover:text-hmif-teal"
                      >
                        {contact.phone}
                      </a>
                    </ContactInfo>
                  )}

                  {contact.address && (
                    <ContactInfo icon="⌖" title="Alamat">
                      <p className="whitespace-pre-line">{contact.address}</p>
                    </ContactInfo>
                  )}

                  {!contact.email && !contact.phone && !contact.address && (
                    <p className="text-sm leading-7 text-slate-500">
                      Informasi kontak resmi HMIF belum tersedia.
                    </p>
                  )}
                </div>
              )}

              <div className="my-8 border-t border-slate-200" />

              <h3 className="font-heading text-base font-extrabold text-hmif-navy">
                Ikuti media sosial kami
              </h3>

              {loading ? (
                <p className="mt-3 text-sm text-slate-400">
                  Memuat media sosial...
                </p>
              ) : availableSocials.length > 0 ? (
                <div className="mt-5 flex flex-wrap gap-3">
                  {availableSocials.map((platform) => (
                    <a
                      key={platform.key}
                      href={social[platform.key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={platform.label}
                      title={platform.label}
                      className="grid size-11 place-items-center rounded-full border border-slate-200 text-sm font-bold text-slate-600 transition hover:border-hmif-teal hover:bg-hmif-teal hover:text-white"
                    >
                      {platform.icon}
                    </a>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm text-slate-500">
                  Kanal media sosial resmi belum tersedia.
                </p>
              )}
            </div>

            {/* Right column */}
            <div id="contact-form" className="scroll-mt-28">
              <h2 className="font-heading text-xl font-extrabold text-hmif-navy">
                Kirim pesan kepada kami
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Lengkapi formulir berikut. Pesanmu akan disiapkan melalui
                aplikasi email.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <FormField
                  label="Nama Lengkap"
                  name="name"
                  placeholder="Masukkan nama lengkap"
                  value={form.name}
                  onChange={handleChange}
                />

                <FormField
                  label="Alamat Email"
                  name="email"
                  type="email"
                  placeholder="nama@email.com"
                  value={form.email}
                  onChange={handleChange}
                />

                <FormField
                  label="Subjek"
                  name="subject"
                  placeholder="Apa yang ingin kamu diskusikan?"
                  value={form.subject}
                  onChange={handleChange}
                />

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold text-hmif-navy"
                  >
                    Pesan
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    maxLength={4000}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tuliskan pesanmu di sini..."
                    className="w-full resize-y rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm leading-7 text-slate-700 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-hmif-teal focus:ring-4 focus:ring-hmif-teal/10"
                  />

                  <p className="mt-2 text-right text-xs text-slate-400">
                    {form.message.length}/4000 karakter
                  </p>
                </div>

                {!loading && !recipient && (
                  <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-700">
                    Email resmi HMIF belum dikonfigurasi. Form belum dapat
                    digunakan.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading || !recipient}
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-hmif-teal px-6 py-4 text-sm font-bold text-white transition hover:bg-hmif-teal-dark disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                  Buka Aplikasi Email
                  <span aria-hidden="true">↗</span>
                </button>

                <p className="text-xs leading-6 text-slate-400">
                  Pengiriman pesan dilakukan melalui aplikasi email di
                  perangkatmu. Pesan belum terkirim sampai kamu menekan tombol
                  kirim di aplikasi tersebut.
                </p>
              </form>
            </div>
          </section>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Himpunan Mahasiswa Informatika · Universitas Bina Sarana Informatika
        </p>
      </div>
    </main>
  );
}
