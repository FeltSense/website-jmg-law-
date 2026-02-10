import Link from 'next/link';
import { Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-semibold text-white mb-4">
              JMG Law Group
            </h3>
            <p className="text-slate-400 leading-relaxed max-w-md mb-6">
              Experienced legal representation you can trust, serving Miami Beach with personalized attention and proven results.
            </p>
            <div className="space-y-3">
              <a
                href="tel:+13054477272"
                className="flex items-center gap-3 text-slate-300 hover:text-primary-400 transition-colors group"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-800 group-hover:bg-slate-700 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="font-medium">+1 305-447-7272</span>
              </a>
              <div className="flex items-start gap-3 text-slate-400">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-800 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="leading-relaxed pt-2">
                  929 Alton Rd Suite 500<br />
                  Miami Beach, FL 33139, USA
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="#services"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="#about"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="text-white font-semibold mb-4">Practice Areas</h4>
            <ul className="space-y-3">
              <li className="text-slate-400">Business Law</li>
              <li className="text-slate-400">Real Estate</li>
              <li className="text-slate-400">Personal Injury</li>
              <li className="text-slate-400">Family Law</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © {currentYear} JMG Law Group. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link
                href="#"
                className="text-slate-500 hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                className="text-slate-500 hover:text-white transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}