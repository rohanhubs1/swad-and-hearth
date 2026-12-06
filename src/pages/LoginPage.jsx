import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Lock, LogIn, Mail, ShieldCheck, Sparkles, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function LoginPage() {
  const { login } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleRedirect = (user) => {
    const fallback = user.role === 'admin' ? '/admin' : '/account';
    const target = location.state?.from;
    if (target && (target !== '/admin' || user.role === 'admin')) {
      navigate(target, { replace: true });
    } else {
      navigate(fallback, { replace: true });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }
    const res = login(email, password);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    handleRedirect(res.user);
  };

  const handleDemoLogin = (demoEmail, demoPassword, destination) => {
    setError('');
    setEmail(demoEmail);
    setPassword(demoPassword);
    const res = login(demoEmail, demoPassword);
    if (res.ok) {
      navigate(destination, { replace: true });
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Sign-in Form */}
        <div className="rounded-3xl border border-[#3A0E14]/10 bg-white p-8 shadow-sm sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B1E2B]">
            Welcome Back
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold text-[#3A0E14]">
            Sign In to Swad &amp; Hearth
          </h1>
          <p className="mt-2 text-sm text-[#2A1115]/75">
            Access your saved addresses, order history, and wishlist.
          </p>

          {error && (
            <div className="mt-5 rounded-xl border border-[#8B1E2B]/30 bg-[#8B1E2B]/10 px-4 py-3 text-xs font-medium text-[#8B1E2B]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
                Email Address
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3A0E14]/45" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] py-2.5 pl-10 pr-4 text-sm focus:border-[#8B1E2B] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3A0E14]/45" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] py-2.5 pl-10 pr-4 text-sm focus:border-[#8B1E2B] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#8B1E2B] px-6 py-3 text-sm font-semibold text-[#FBF7F0] shadow-md transition hover:bg-[#3A0E14]"
            >
              <LogIn className="h-4 w-4 text-[#D98A1C]" />
              Sign In
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#2A1115]/75">
            New to Swad &amp; Hearth?{' '}
            <Link
              to="/register"
              className="font-semibold text-[#8B1E2B] underline decoration-[#D98A1C] underline-offset-4 hover:text-[#3A0E14]"
            >
              Create an account
            </Link>
          </p>
        </div>

        {/* Quick Access Card */}
        <aside className="flex flex-col justify-between rounded-3xl border border-[#D98A1C]/35 bg-[#3A0E14] p-8 text-[#FBF7F0] shadow-lg">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D98A1C]/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#D98A1C]">
              <Sparkles className="h-3.5 w-3.5" />
              Instant Access
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold">
              Quick Sign-In
            </h2>
            <p className="mt-2 text-sm text-[#FBF7F0]/80">
              Sign in with one click to explore the Customer Portal or Admin Console.
            </p>

            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-[#FBF7F0]/15 bg-[#FBF7F0]/5 p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <User className="h-4 w-4 text-[#D98A1C]" />
                    <span className="font-semibold">Customer Account</span>
                  </div>
                  <span className="rounded-full bg-[#FBF7F0]/10 px-2.5 py-0.5 text-[11px]">
                    /account
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#FBF7F0]/70">
                  customer@swadandhearth.example · demo123
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleDemoLogin(
                      'customer@swadandhearth.example',
                      'demo123',
                      '/account'
                    )
                  }
                  className="mt-3 w-full rounded-full bg-[#D98A1C] px-4 py-2 text-xs font-bold text-[#3A0E14] transition hover:bg-[#FBF7F0]"
                >
                  Sign In as Customer
                </button>
              </div>

              <div className="rounded-2xl border border-[#FBF7F0]/15 bg-[#FBF7F0]/5 p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="h-4 w-4 text-[#D98A1C]" />
                    <span className="font-semibold">Admin Console</span>
                  </div>
                  <span className="rounded-full bg-[#FBF7F0]/10 px-2.5 py-0.5 text-[11px]">
                    /admin
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#FBF7F0]/70">
                  admin@swadandhearth.example · admin123
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleDemoLogin(
                      'admin@swadandhearth.example',
                      'admin123',
                      '/admin'
                    )
                  }
                  className="mt-3 w-full rounded-full border border-[#D98A1C] bg-transparent px-4 py-2 text-xs font-bold text-[#D98A1C] transition hover:bg-[#D98A1C] hover:text-[#3A0E14]"
                >
                  Sign In as Admin
                </button>
              </div>
            </div>
          </div>

          <p className="mt-6 text-xs text-[#FBF7F0]/60">
            Your session stays active across page refreshes.
          </p>
        </aside>
      </div>
    </div>
  );
}
