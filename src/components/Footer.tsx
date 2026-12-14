import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {

  return (
    <footer className="border-t border-[#27272F] bg-[#08080B]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          {/* Brand & Tagline */}
          <div className="max-w-sm">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src="/creatorlens-icon.png"
                alt="CreatorLENS official app icon"
                className="h-8 w-8 rounded-lg border border-[#27272F] object-cover"
                width={32}
                height={32}
                loading="lazy"
              />
              <span className="text-base font-semibold tracking-tight text-white">
                Creator<span className="text-[#A78BFA]">LENS</span>
              </span>
            </Link>
            <p className="mt-3 text-xs font-medium tracking-[0.18em] text-[#A78BFA] uppercase">
              {SITE_CONFIG.brand.tagline}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
              A mobile camera experience built for modern content creators.
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h2 className="text-xs font-semibold tracking-wider text-white uppercase">Product</h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <Link to="/features" className="text-[#A1A1AA] transition-colors hover:text-white">
                    Features
                  </Link>
                </li>
                <li>
                  <Link to="/preview" className="text-[#A1A1AA] transition-colors hover:text-white">
                    Product Preview
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="text-[#A1A1AA] transition-colors hover:text-white">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold tracking-wider text-white uppercase">Connect</h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <Link to="/contact" className="text-[#A1A1AA] transition-colors hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold tracking-wider text-white uppercase">Legal</h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <Link to="/privacy" className="text-[#A1A1AA] transition-colors hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-[#A1A1AA] transition-colors hover:text-white">
                    Terms of Use
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#27272F] pt-6 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <p>&copy; {CURRENT_YEAR} {SITE_CONFIG.brand.name}. All rights reserved.</p>
          <p>Android: {SITE_CONFIG.release.androidStatus} &middot; iOS: {SITE_CONFIG.release.iosStatus}</p>
        </div>
      </div>
    </footer>
  );
}
