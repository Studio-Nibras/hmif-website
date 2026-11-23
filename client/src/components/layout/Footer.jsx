import { Link } from "react-router-dom";
import {
  SiFacebook,
  SiInstagram,
  SiTiktok,
  SiYoutube,
} from "@icons-pack/react-simple-icons";
import logo from "../../assets/hmif-logo.webp";
import usePublicSettings from "../../features/public/settings/usePublicSettings";

const navigationLinks = [
  { label: "Beranda", href: "/" },
  { label: "Tentang HMIF", href: "/tentang" },
  { label: "Program Kerja", href: "/program-kerja" },
  { label: "Berita & Artikel", href: "/berita" },
  { label: "Kontak", href: "/kontak" },
];

const socialPlatforms = [
  { key: "instagram", label: "Instagram", icon: SiInstagram },
  { key: "facebook", label: "Facebook", icon: SiFacebook },
  { key: "youtube", label: "YouTube", icon: SiYoutube },
  { key: "tiktok", label: "TikTok", icon: SiTiktok },
  { key: "linkedin", label: "LinkedIn", mark: "in" },
];

function FooterLink({ href, children }) {
  const className =
    "group inline-flex items-center gap-2 text-sm leading-7 text-sky-100/65 transition-colors duration-200 hover:text-white";

  if (href.startsWith("/")) {
    return (
      <Link to={href} className={className}>
        <span className="h-px w-0 bg-hmif-cyan transition-all duration-200 group-hover:w-3" />
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

function FooterHeading({ children }) {
  return (
    <h2 className="mb-5 font-heading text-sm font-extrabold tracking-wide text-white">
      {children}
    </h2>
  );
}

function ContactItem({ label, value, href }) {
  if (!value) return null;

  const content = (
    <>
      <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-sky-100/40">
        {label}
      </span>
      <span className="mt-1 block break-words text-sm leading-6 text-sky-100/75 transition-colors hover:text-white">
        {value}
      </span>
    </>
  );

  return (
    <li>
      {href ? (
        <a href={href} className="block">
          {content}
        </a>
      ) : (
        <div>{content}</div>
      )}
    </li>
  );
}

export default function Footer() {
  const { settings } = usePublicSettings();

  const contact = settings?.contact || {};
  const social = settings?.social || {};
  const footer = settings?.footer || {};

  const availableSocials = socialPlatforms.filter(
    (platform) => social[platform.key],
  );

  const hasContact = contact.email || contact.phone || contact.address;

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#002f40] via-hmif-teal-dark to-[#102f46] text-white">
      <div className="pointer-events-none absolute -right-32 -top-40 size-[420px] rounded-full border border-white/[0.05] sm:size-[560px]" />
      <div className="pointer-events-none absolute -right-12 -top-20 size-[300px] rounded-full border border-white/[0.05] sm:size-[400px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 size-[420px] rounded-full bg-hmif-cyan/[0.05] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 pb-7 pt-14 sm:px-8 sm:pt-16 lg:px-10 lg:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1.1fr_0.8fr] lg:gap-12">
          <div className="max-w-sm">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="grid size-20 shrink-0 place-items-center rounded-2xl p-2">
                <img src={logo} alt="" className="size-full object-contain" />
              </span>

              <span>
                <span className="block font-heading text-lg font-extrabold tracking-wide text-white">
                  HMIF UNIBA
                </span>
                <span className="mt-1 block text-xs font-medium text-sky-100/55">
                  Surakarta
                </span>
              </span>
            </Link>

            <p className="mt-6 text-sm leading-7 text-sky-100/65">
              {footer.description ||
                "Himpunan Mahasiswa Informatika UNIBA Surakarta."}
            </p>

            <div className="mt-6 flex items-center gap-2">
              <span className="h-1 w-8 rounded-full bg-hmif-cyan" />
              <span className="h-1 w-3 rounded-full bg-white/20" />
              <span className="h-1 w-3 rounded-full bg-white/20" />
            </div>
          </div>

          <div>
            <FooterHeading>Navigasi</FooterHeading>

            <ul className="space-y-1">
              {navigationLinks.map((item) => (
                <li key={item.label}>
                  <FooterLink href={item.href}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <FooterHeading>Informasi Kontak</FooterHeading>

            {hasContact ? (
              <ul className="space-y-4">
                <ContactItem
                  label="Email"
                  value={contact.email}
                  href={contact.email ? `mailto:${contact.email}` : undefined}
                />

                <ContactItem
                  label="Telepon"
                  value={contact.phone}
                  href={
                    contact.phone
                      ? `tel:${contact.phone.replace(/[^\d+]/g, "")}`
                      : undefined
                  }
                />

                <ContactItem label="Alamat" value={contact.address} />
              </ul>
            ) : (
              <p className="text-sm leading-6 text-sky-100/50">
                Informasi kontak belum tersedia.
              </p>
            )}
          </div>

          <div>
            <FooterHeading>Ikuti Kami</FooterHeading>

            {availableSocials.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {availableSocials.map((platform) => (
                  <a
                    key={platform.key}
                    href={social[platform.key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={platform.label}
                    title={platform.label}
                    className="grid size-11 place-items-center rounded-xl bg-white/[0.05] text-sky-100/80 transition duration-200 hover:-translate-y-1 hover:bg-hmif-cyan hover:text-hmif-teal-dark"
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
              <p className="text-sm leading-6 text-sky-100/50">
                Media sosial belum tersedia.
              </p>
            )}

            <Link
              to="/kontak"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-hmif-cyan transition-colors hover:text-white"
            >
              Hubungi kami
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 sm:mt-16">
          <div className="flex flex-col gap-3 text-xs leading-6 text-sky-100/45 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()}{" "}
              {footer.copyright_text || "HMIF UNIBA Surakarta."}
            </p>

            <Link to="/" className="transition-colors hover:text-white">
              Website Resmi HMIF UNIBA Surakarta
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
