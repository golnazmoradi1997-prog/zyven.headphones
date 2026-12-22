import { useState, type FormEvent } from 'react';
import { LogOut, UserCircle2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function AuthModal() {
  const { isAuthOpen, setAuthOpen, user, signIn, signOut } = useStore();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [city, setCity] = useState('');
  const [province, setProvince] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!isAuthOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!mobile.trim() || !password.trim()) {
      setFeedback('Mobile number and password are required.');
      return;
    }
    signIn({
      mobile: mobile.trim(),
      firstName: firstName.trim() || undefined,
      lastName: lastName.trim() || undefined,
      city: city.trim() || undefined,
      province: province.trim() || undefined,
    });
    setFeedback(
      mode === 'register'
        ? `Account created for ${mobile.trim()}.`
        : `Signed in as ${mobile.trim()}.`,
    );
    window.setTimeout(() => {
      setFeedback(null);
      setPassword('');
      setAuthOpen(false);
    }, 550);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-dark-surface-container-lowest/80 backdrop-blur-md"
      onClick={() => setAuthOpen(false)}
    >
      <div
        className="w-full max-w-md rounded-2xl glass-panel p-6 sm:p-8 flex flex-col gap-5 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setAuthOpen(false)}
          aria-label="Close account modal"
          className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-dark-surface-container-high border border-white/15 text-dark-on-surface flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {user ? (
          <div className="flex flex-col items-center text-center gap-4 py-4">
            <div className="w-14 h-14 rounded-full bg-dark-primary/15 border border-dark-primary/60 flex items-center justify-center text-dark-primary">
              <UserCircle2 className="w-7 h-7" />
            </div>
            <div>
              <h3 id="auth-modal-title" className="text-xl font-semibold text-dark-on-surface">
                {user.firstName
                  ? `${user.firstName}${user.lastName ? ` ${user.lastName}` : ''}`
                  : 'ZYVEN Member'}
              </h3>
              <p className="text-sm text-dark-on-surface-variant mt-1 font-mono">{user.mobile}</p>
              {(user.city || user.province) && (
                <p className="text-xs text-dark-on-surface-variant mt-1">
                  {[user.city, user.province].filter(Boolean).join(', ')}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                signOut();
                setAuthOpen(false);
              }}
              className="w-full mt-2 py-3 rounded-xl bg-dark-surface-container-high border border-white/15 text-sm font-semibold text-dark-on-surface hover:bg-dark-surface-container-highest transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-1 pr-10">
              <span className="text-xs font-semibold text-dark-primary">ZYVEN Account</span>
              <h3 id="auth-modal-title" className="text-xl font-semibold text-dark-on-surface">
                Sign in or Create Account
              </h3>
            </div>

            <div
              className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-dark-surface-container-lowest/70 border border-white/10"
              role="tablist"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                onClick={() => {
                  setMode('login');
                  setFeedback(null);
                }}
                className={`py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  mode === 'login'
                    ? 'bg-dark-primary text-dark-on-primary'
                    : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                onClick={() => {
                  setMode('register');
                  setFeedback(null);
                }}
                className={`py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  mode === 'register'
                    ? 'bg-dark-primary text-dark-on-primary'
                    : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                }`}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5" noValidate>
              <div className="flex flex-col gap-1">
                <label htmlFor="auth-mobile" className="text-xs font-medium text-dark-on-surface">
                  Mobile Number *
                </label>
                <input
                  id="auth-mobile"
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="0912 345 6789"
                  className="w-full px-4 py-2.5 rounded-xl bg-dark-surface-container-high/80 border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="auth-password" className="text-xs font-medium text-dark-on-surface">
                  Password *
                </label>
                <input
                  id="auth-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 rounded-xl bg-dark-surface-container-high/80 border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                />
              </div>

              {mode === 'register' && (
                <div className="flex flex-col gap-2.5 pt-2 border-t border-white/10">
                  <span className="text-xs text-dark-on-surface-variant">
                    Optional Profile Details
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First Name"
                      aria-label="First Name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-dark-surface-container-high/80 border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                    />
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Last Name"
                      aria-label="Last Name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-dark-surface-container-high/80 border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City"
                      aria-label="City"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-dark-surface-container-high/80 border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                    />
                    <input
                      type="text"
                      value={province}
                      onChange={(e) => setProvince(e.target.value)}
                      placeholder="Province"
                      aria-label="Province"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-dark-surface-container-high/80 border border-white/15 text-dark-on-surface placeholder:text-dark-on-surface-variant text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                    />
                  </div>
                </div>
              )}

              {feedback && <p className="text-xs text-dark-primary">{feedback}</p>}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-dark-primary text-dark-on-primary text-sm font-semibold hover:opacity-95 transition-opacity mt-1 cursor-pointer"
              >
                {mode === 'register' ? 'Create Account' : 'Sign In'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
