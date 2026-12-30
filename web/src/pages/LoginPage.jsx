import { useCallback, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Landmark, Lock, LogIn, ShieldCheck } from 'lucide-react';
import { LOGIN_ROLES, ROLE_CONFIG, DEFAULT_PASSWORD } from '../data-login.js';

export default function LoginPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState('bendahara');
  const [email, setEmail] = useState(ROLE_CONFIG.bendahara.email);
  const [password, setPassword] = useState(DEFAULT_PASSWORD);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();
  const redirectTimer = useRef();

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const selectRole = (key) => {
    setRole(key);
    setEmail(ROLE_CONFIG[key].email);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    showToast('Berhasil masuk! Mengalihkan ke panel...');
    const target = ROLE_CONFIG[role].target;
    clearTimeout(redirectTimer.current);
    redirectTimer.current = setTimeout(() => navigate(target), 600);
  };

  const config = ROLE_CONFIG[role];

  return (
    <div className="min-h-screen w-full bg-background flex flex-col justify-between relative">
      <header className="w-full px-page-mobile md:px-page-desktop py-lg flex items-center justify-between gap-sm max-w-5xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-xs px-md py-sm rounded-xl bg-surface border border-outline text-on-surface-body hover:text-on-surface hover:bg-surface-subtle transition-colors duration-state-change"
        >
          <ArrowLeft className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
          <span className="font-label text-label-md">Kembali ke Beranda</span>
        </Link>

        <span
          role="status"
          className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-primary-container text-on-primary-container shrink-0"
        >
          <ShieldCheck className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
          <span className="font-label text-label-sm">Portal Pengurus</span>
        </span>
      </header>

      <main className="flex-1 w-full px-page-mobile md:px-page-desktop py-lg flex items-center justify-center">
        <article className="w-full max-w-md bg-surface rounded-2xl border border-outline shadow-sm p-xl flex flex-col gap-lg">
          <div className="flex flex-col items-center text-center gap-sm">
            <div className="w-12 h-12 rounded-2xl bg-primary-container text-primary flex items-center justify-center">
              <Landmark className="w-6 h-6 stroke-[1.75]" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-xs">
              <h1 className="font-headline text-headline-md text-on-surface">Masuk Pengurus Masjid</h1>
              <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                Akses panel keuangan Masjid Al-Ikhlas sesuai peran akun Anda.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-xs">
            <span className="font-label text-label-sm text-on-surface-muted">Pilih Peran Akses</span>
            <div className="grid grid-cols-3 gap-xs bg-surface-subtle p-xs rounded-xl border border-outline" role="tablist" aria-label="Pilih peran pengurus">
              {LOGIN_ROLES.map((r) => {
                const active = role === r.key;
                return (
                  <button
                    key={r.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => selectRole(r.key)}
                    className={`py-xs px-sm rounded-md font-label text-label-sm transition-colors duration-state-change ${
                      active ? 'bg-surface text-on-surface shadow-sm' : 'text-on-surface-body'
                    }`}
                  >
                    {r.label}
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-md">
            <div className="flex flex-col gap-xs">
              <label htmlFor="login-email" className="font-label text-label-md text-on-surface">Email atau No. WhatsApp</label>
              <input
                id="login-email"
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-lg py-md rounded-xl border border-outline bg-background text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
                placeholder="nama@alikhlas.or.id"
              />
            </div>

            <div className="flex flex-col gap-xs">
              <label htmlFor="login-password" className="font-label text-label-md text-on-surface">Kata Sandi</label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-lg pr-12 py-md rounded-xl border border-outline bg-background text-on-surface font-body text-body-md focus:border-primary focus:ring-primary"
                  placeholder="Masukkan kata sandi"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="Tampilkan atau sembunyikan kata sandi"
                  className="absolute right-md top-1/2 -translate-y-1/2 text-on-surface-muted hover:text-on-surface p-xs"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-sm">
              <label className="flex items-center gap-xs cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded-sm border-outline-strong text-primary focus:ring-primary"
                />
                <span className="font-body text-body-sm text-on-surface-body">Ingat perangkat ini</span>
              </label>
              <button
                type="button"
                onClick={() => showToast('Hubungi Super Admin (Ust. Farhan) untuk reset kata sandi.')}
                className="font-label text-label-sm text-primary hover:underline"
              >
                Lupa sandi?
              </button>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-sm px-xl py-md rounded-xl bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
            >
              <LogIn className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              <span className="font-label text-label-lg">{config.label}</span>
            </button>
          </form>

          <div className="pt-md border-t border-outline flex items-center justify-center gap-xs text-on-surface-muted">
            <Lock className="w-3.5 h-3.5 stroke-[1.75] shrink-0" aria-hidden="true" />
            <span className="font-label text-label-sm text-center">Aktivitas login tercatat di Audit Log DKM</span>
          </div>
        </article>
      </main>

      <footer className="w-full py-lg px-page-mobile text-center">
        <p className="font-label text-label-sm text-on-surface-muted">Kas Masjid Pro • Masjid Al-Ikhlas Jakarta Selatan</p>
      </footer>

      <div
        hidden={!toast}
        role="status"
        aria-live="polite"
        className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-on-surface text-surface px-lg py-sm rounded-xl shadow-md font-label text-label-md max-w-[calc(100vw-2rem)] text-center"
      >
        <span>{toast}</span>
      </div>
    </div>
  );
}
