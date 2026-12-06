import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { BRAND } from '../data/products';

export default function Footer() {
  return (
    <footer className="border-t border-[#D98A1C]/25 bg-[#3A0E14] text-[#FBF7F0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <BrandLogo variant="light" size="md" showTagline />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#FBF7F0]/80">
              Handcrafted traditional Indian Thekua and festive Kesar Mawa Gujiya,
              slow-cooked in pure A2 cow ghee and packed fresh in our artisan kitchen.
            </p>
            <p className="mt-3 text-xs font-medium uppercase tracking-widest text-[#D98A1C]">
              {BRAND.handle} · Small-Batch Mithai Studio
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-[#D98A1C]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FBF7F0]/85">
              <li>
                <Link to="/shop" className="transition hover:text-[#D98A1C]">
                  Shop All Sweets
                </Link>
              </li>
              <li>
                <Link to="/our-story" className="transition hover:text-[#D98A1C]">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/ingredients" className="transition hover:text-[#D98A1C]">
                  Ingredients &amp; Quality
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="transition hover:text-[#D98A1C]">
                  Checkout
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-[#D98A1C]">
                  Contact &amp; Bulk Gifting
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-[#D98A1C]">
              Kitchen Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#FBF7F0]/85">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D98A1C]" />
                <span>{BRAND.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D98A1C]" />
                <span>{BRAND.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D98A1C]" />
                <span>{BRAND.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FBF7F0]/15 pt-6 text-xs text-[#FBF7F0]/65 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.name} ({BRAND.handle}). All rights
            reserved.
          </p>
          <p>
            Promo Code: <span className="font-semibold text-[#D98A1C]">SWAD10</span> ·
            Handcrafted in Small Batches
          </p>
        </div>
      </div>
    </footer>
  );
}
