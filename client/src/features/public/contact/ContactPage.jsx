import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import {
  SiFacebook,
  SiInstagram,
  SiTiktok,
  SiYoutube,
} from "@icons-pack/react-simple-icons";
import usePublicSettings from "../settings/usePublicSettings";

const socialPlatforms = [
  { key: "instagram", label: "Instagram", icon: SiInstagram },
  { key: "facebook", label: "Facebook", icon: SiFacebook },
  { key: "youtube", label: "YouTube", icon: SiYoutube },
  { key: "tiktok", label: "TikTok", icon: SiTiktok },
  { key: "linkedin", label: "LinkedIn", mark: "in" },
];

function ContactInfo({ icon, title, children }) {
  const Icon = icon;

  return (
    <div className="flex items-start gap-4">
      <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-hmif-teal/10 text-hmif-teal">
        <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
      </div>

      <div className="min-w-0 pt-0.5">
        <h3 className="text-sm font-bold text-hmif-navy">{title}</h3>
        <div className="mt-1 text-sm leading-6 text-slate-500">{children}</div>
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
        required
        className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-hmif-teal focus:bg-white focus:ring-4 focus:ring-hmif-teal/10"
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
    <main className="min-h-screen bg-hmif-surface px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <div className="mx-auto max-w-7xl">
        {/* <header className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-hmif-teal/10 bg-white px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-hmif-teal shadow-sm sm:text-xs">
            <span className="size-1.5 rounded-full bg-hmif-cyan" />
            Hubungi HMIF
          </div>

          <h1 className="mt-6 font-heading text-4xl font-extrabold leading-[1.12] tracking-tight text-hmif-navy sm:text-5xl lg:text-6xl">
            Mari terhubung.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
            Punya pertanyaan, ide, atau ingin berkolaborasi? Kami terbuka untuk
            mendengar dan berbincang denganmu.
          </p>
        </header> */}

        <div className="mx-auto mt-12 grid max-w-6xl items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <section className="py-2">
            <h2 className="font-heading text-xl font-extrabold text-hmif-navy">
              Informasi kontak
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              Hubungi kami melalui kanal resmi HMIF UNIBA Surakarta.
            </p>

            {loading ? (
              <p className="mt-8 text-sm text-slate-400">
                Memuat informasi kontak...
              </p>
            ) : (
              <div className="mt-8 space-y-6">
                {contact.email && (
                  <ContactInfo icon={Mail} title="Email">
                    <a
                      href={`mailto:${contact.email}`}
                      className="break-all transition-colors hover:text-hmif-teal"
                    >
                      {contact.email}
                    </a>
                  </ContactInfo>
                )}

                {contact.phone && (
                  <ContactInfo icon={Phone} title="Telepon">
                    <a
                      href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
                      className="transition-colors hover:text-hmif-teal"
                    >
                      {contact.phone}
                    </a>
                  </ContactInfo>
                )}

                {contact.address && (
                  <ContactInfo icon={MapPin} title="Alamat">
                    <p className="whitespace-pre-line">{contact.address}</p>
                  </ContactInfo>
                )}

                {!contact.email && !contact.phone && !contact.address && (
                  <p className="rounded-xl border border-dashed border-slate-300 px-4 py-4 text-sm leading-6 text-slate-500">
                    Informasi kontak resmi HMIF belum tersedia.
                  </p>
                )}
              </div>
            )}

            <div className="my-8 border-t border-slate-200" />

            <h2 className="font-heading text-base font-extrabold text-hmif-navy">
              Ikuti media sosial
            </h2>

            {loading ? (
              <p className="mt-3 text-sm text-slate-400">
                Memuat media sosial...
              </p>
            ) : availableSocials.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {availableSocials.map((platform) => (
                  <a
                    key={platform.key}
                    href={social[platform.key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={platform.label}
                    title={platform.label}
                    className="grid size-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:border-hmif-teal hover:bg-hmif-teal hover:text-white"
                  >
                    {platform.icon ? (
                      <platform.icon aria-hidden="true" className="size-5" />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="text-sm font-extrabold"
                      >
                        {platform.mark}
                      </span>
                    )}
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-slate-500">
                Kanal media sosial resmi belum tersedia.
              </p>
            )}
          </section>

          <section
            id="contact-form"
            className="scroll-mt-28 rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm sm:p-8 lg:p-10"
          >
            <div className="mb-7">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-hmif-teal">
                Formulir kontak
              </p>
              <h2 className="mt-2 font-heading text-xl font-extrabold text-hmif-navy sm:text-2xl">
                Kirim pesan kepada kami
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-500">
                Pesan akan disiapkan melalui aplikasi email di perangkatmu.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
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
              </div>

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
                  className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm leading-7 text-slate-700 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-hmif-teal focus:bg-white focus:ring-4 focus:ring-hmif-teal/10"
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
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-hmif-teal px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-hmif-teal-dark disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                Buka aplikasi email
                <Send aria-hidden="true" className="size-4" />
              </button>

              <p className="text-xs leading-6 text-slate-400">
                Pesan belum terkirim sampai kamu menekan tombol kirim di
                aplikasi email.
              </p>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
