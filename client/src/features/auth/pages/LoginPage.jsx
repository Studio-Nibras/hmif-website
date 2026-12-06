import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { Button, Input } from "../../../components/ui";
import { loginAdmin } from "../services/authService";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await loginAdmin(email, password);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err.message || "Login gagal. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-hmif-surface px-5 py-10">
      <div className="pointer-events-none absolute -right-28 -top-32 size-96 rounded-full bg-hmif-sky/35 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 size-[420px] rounded-full bg-hmif-cyan/15 blur-3xl" />

      <section className="relative w-full max-w-[440px]">
        {/* <div className="mb-5 flex items-center justify-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-hmif-teal to-hmif-teal-dark font-heading text-lg font-extrabold text-white shadow-lg shadow-hmif-teal/20">
            H
          </span>
          <span className="font-heading text-sm font-extrabold tracking-wide text-hmif-navy">
            HMIF UNIBA
          </span>
        </div> */}

        <div className="rounded-3xl border border-hmif-navy/[0.08] bg-white p-6 shadow-[0_24px_70px_-30px_rgba(23,54,79,0.28)] sm:p-9">
          <div className="mb-7 text-center">
            {/* <span className="inline-flex items-center gap-2 rounded-full bg-hmif-teal/5 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-hmif-teal">
              <ShieldCheck aria-hidden="true" className="size-3.5" />
              Portal administrator
            </span> */}
            <h1 className="mt-5 font-heading text-2xl font-extrabold tracking-tight text-hmif-navy sm:text-[28px]">
              Selamat datang kembali
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Masuk untuk mengelola website HMIF UNIBA.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative">
              <Mail
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-[42px] size-[18px] text-slate-400"
              />
              <Input
                id="email"
                label="Email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="admin@hmif.com"
                autoComplete="username"
                required
                className="min-h-12 rounded-xl bg-slate-50 pl-11 focus:bg-white"
              />
            </div>

            <div className="relative">
              <LockKeyhole
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-[42px] size-[18px] text-slate-400"
              />
              <Input
                id="password"
                label="Password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Masukkan password"
                autoComplete="current-password"
                required
                className="min-h-12 rounded-xl bg-slate-50 pl-11 focus:bg-white"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              loading={loading}
              fullWidth
              className="mt-2 min-h-[52px] rounded-xl font-heading font-bold"
            >
              {loading ? "Memverifikasi..." : "Masuk"}
              {!loading && <ArrowRight aria-hidden="true" className="size-4" />}
            </Button>
          </form>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
            <ShieldCheck aria-hidden="true" className="size-4 text-hmif-teal" />
            Akses khusus administrator
          </div>

          <Link
            to="/"
            className="mt-7 inline-flex w-full items-center justify-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-hmif-teal"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Kembali ke halaman utama
          </Link>
        </div>
      </section>
    </main>
  );
}
