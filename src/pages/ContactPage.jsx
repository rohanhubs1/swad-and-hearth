import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { BRAND } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function ContactPage() {
  const { addInquiry } = useStore();
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'Festive Gifting & Bulk Orders',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    addInquiry(form);
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B1E2B]">
          Get in Touch
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold text-[#3A0E14] sm:text-5xl">
          Contact Swad &amp; Hearth
        </h1>
        <p className="mt-3 text-sm text-[#2A1115]/75 sm:text-base">
          Planning a Diwali corporate hamper, wedding favor box, or have a question about
          our artisan kitchen? Reach out below.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        {/* Contact info card */}
        <div className="rounded-3xl bg-[#3A0E14] p-8 text-[#FBF7F0] shadow-lg">
          <h2 className="font-display text-3xl font-bold text-[#D98A1C]">
            Artisan Kitchen Desk
          </h2>
          <p className="mt-2 text-sm text-[#FBF7F0]/80">
            Reach our kitchen team for festive hampers, bulk gifting, or order assistance.
          </p>

          <ul className="mt-8 space-y-5 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D98A1C]" />
              <div>
                <p className="font-semibold">Phone / WhatsApp</p>
                <p className="text-[#FBF7F0]/80">{BRAND.phone}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#D98A1C]" />
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-[#FBF7F0]/80">{BRAND.email}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D98A1C]" />
              <div>
                <p className="font-semibold">Kitchen Address</p>
                <p className="text-[#FBF7F0]/80">{BRAND.location}</p>
              </div>
            </li>
          </ul>

          <div className="mt-10 rounded-2xl border border-[#D98A1C]/30 bg-[#FBF7F0]/5 p-4 text-xs text-[#FBF7F0]/80">
            <p className="font-semibold text-[#D98A1C]">Festive &amp; Corporate Gifting</p>
            <p className="mt-1">
              Planning bulk hampers or custom-ribbon boxes? Share your quantity and
              preferred delivery city in the form.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-3xl border border-[#3A0E14]/10 bg-white p-8 shadow-sm">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <CheckCircle2 className="h-12 w-12 text-emerald-600" />
              <h3 className="mt-4 font-display text-3xl font-bold text-[#3A0E14]">
                Message Received
              </h3>
              <p className="mt-2 max-w-md text-sm text-[#2A1115]/75">
                Thank you, {form.name || 'friend'}! Our kitchen team has received your
                inquiry and will respond shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    name: '',
                    email: '',
                    topic: 'Festive Gifting & Bulk Orders',
                    message: '',
                  });
                }}
                className="mt-6 rounded-full bg-[#3A0E14] px-6 py-2.5 text-sm font-semibold text-[#FBF7F0]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
                    Your Name
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Aarav Sharma"
                    className="mt-1.5 w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-4 py-2.5 text-sm focus:border-[#8B1E2B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-4 py-2.5 text-sm focus:border-[#8B1E2B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
                  Inquiry Topic
                </label>
                <select
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-4 py-2.5 text-sm focus:border-[#8B1E2B] focus:outline-none"
                >
                  <option>Festive Gifting &amp; Bulk Orders</option>
                  <option>Product &amp; Ingredient Question</option>
                  <option>Order &amp; Delivery Support</option>
                  <option>General Feedback</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#3A0E14]">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your festive box requirements..."
                  className="mt-1.5 w-full rounded-xl border border-[#3A0E14]/20 bg-[#FBF7F0] px-4 py-2.5 text-sm focus:border-[#8B1E2B] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#8B1E2B] px-7 py-3 text-sm font-semibold text-[#FBF7F0] shadow-md transition hover:bg-[#3A0E14]"
              >
                <Send className="h-4 w-4 text-[#D98A1C]" />
                Send Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
