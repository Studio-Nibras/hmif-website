import { useEffect, useRef, useState } from "react";
import { Check, Link2 } from "lucide-react";

export default function ShareArticleButton() {
  const [showSuccess, setShowSuccess] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShowSuccess(true);

      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = window.setTimeout(() => {
        setShowSuccess(false);
        timeoutRef.current = null;
      }, 2500);
    } catch {
      // Clipboard tidak tersedia pada browser ini.
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copyLink}
        aria-label="Salin tautan artikel"
        title="Salin tautan artikel"
        className="grid size-9 place-items-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-hmif-teal/30 hover:bg-hmif-teal/5 hover:text-hmif-teal"
      >
        <Link2 aria-hidden="true" size={16} strokeWidth={2} />
      </button>

      {showSuccess && (
        <div
          role="status"
          className="fixed right-5 top-24 z-50 flex items-center gap-2 rounded-xl bg-hmif-navy px-4 py-3 text-sm font-bold text-white shadow-lg shadow-slate-900/20"
        >
          <span className="grid size-5 place-items-center rounded-full bg-emerald-400 text-hmif-navy">
            <Check aria-hidden="true" size={13} strokeWidth={3} />
          </span>
          Link berita berhasil disalin
        </div>
      )}
    </>
  );
}
