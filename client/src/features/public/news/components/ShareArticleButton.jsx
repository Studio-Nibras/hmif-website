import { useState } from "react";

export default function ShareArticleButton({ title }) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }

      await navigator.clipboard.writeText(url);
      setCopied(true);

      window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      if (error.name !== "AbortError") {
        try {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2000);
        } catch {
          // Clipboard tidak tersedia pada browser ini.
        }
      }
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-hmif-teal px-4 py-3 text-sm font-bold text-white transition hover:bg-hmif-teal-dark"
    >
      {copied ? (
        <>
          <span aria-hidden="true">✓</span>
          Link berhasil disalin
        </>
      ) : (
        <>
          <span aria-hidden="true">↗</span>
          Bagikan artikel
        </>
      )}
    </button>
  );
}
