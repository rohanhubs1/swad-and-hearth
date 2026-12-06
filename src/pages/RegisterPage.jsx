import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, Phone, User, UserPlus } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function RegisterPage() {
  const { register } = useStore();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (form.name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!form.email.trim() || !form.email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const res = register(form);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    navigate('/account', { replace: true });
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-14 sm:px-6">
      <div className="rounded-3xl border border-[#3A0E14]/10 bg-white p-8 shadow-sm sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B1E2B]">
          Join the Hearth
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold text-[#3A0E14]">
          Create Customer Account
        </h1>
        <p className="mt-2 text-sm text-[#2A1115]/75">
          Save delivery addresses, track orders, and manage your wishlist.
        </p>

        {error && (
          <div className="mt-5 rounded-xl border border-[#8B1E2B]/30 bg-[#8B1E2B]/10 px-4 py-3 text-xs font-medium text-[#8B1E2B]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
              Full Name
            </label>
            <div className="relative mt-1.5">
              <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3A0E14]/45" />
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Aarav Sharma"
                className="w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] py-2.5 pl-10 pr-4 text-sm focus:border-[#8B1E2B] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
              Email Address
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3A0E14]/45" />
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] py-2.5 pl-10 pr-4 text-sm focus:border-[#8B1E2B] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
              Phone (Optional)
            </label>
            <div className="relative mt-1.5">
              <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3A0E14]/45" />
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 90000 00000"
                className="w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] py-2.5 pl-10 pr-4 text-sm focus:border-[#8B1E2B] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3A0E14]/45" />
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Min 6 chars"
                  className="w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] py-2.5 pl-10 pr-4 text-sm focus:border-[#8B1E2B] focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
                Confirm Password
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3A0E14]/45" />
                <input
                  type="password"
                  value={form.confirmPassword}
                  onChange={(e) =>
                    setForm({ ...form, confirmPassword: e.target.value })
                  }
                  placeholder="Repeat password"
                  className="w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] py-2.5 pl-10 pr-4 text-sm focus:border-[#8B1E2B] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#8B1E2B] px-6 py-3 text-sm font-semibold text-[#FBF7F0] shadow-md transition hover:bg-[#3A0E14]"
          >
            <UserPlus className="h-4 w-4 text-[#D98A1C]" />
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#2A1115]/75">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-[#8B1E2B] underline decoration-[#D98A1C] underline-offset-4 hover:text-[#3A0E14]"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
