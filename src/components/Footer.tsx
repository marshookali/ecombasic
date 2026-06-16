import Link from "next/link";
import { Camera, Globe, MessageCircle } from "lucide-react"; 

export default function Footer() {
  return (
    <footer className="bg-[var(--color-brand-espresso)] text-[var(--color-brand-cream)] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1 - Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="font-playfair text-2xl text-[var(--color-brand-cream)] font-bold">
              CLASSIC TOTE
            </Link>
            <p className="text-body-sm text-[var(--color-brand-cream)] opacity-70">
              Timeless bags for modern life.
            </p>
            <div className="flex gap-4 mt-2">
              <a href="#" className="text-[var(--color-brand-cream)] hover:text-white transition-colors" aria-label="Instagram">
                <Camera className="w-5 h-5" />
              </a>
              <a href="#" className="text-[var(--color-brand-cream)] hover:text-white transition-colors" aria-label="Facebook">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="text-[var(--color-brand-cream)] hover:text-white transition-colors" aria-label="Pinterest">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2 - Shop */}
          <div className="flex flex-col gap-4">
            <h4 className="text-caption text-white">Shop</h4>
            <div className="flex flex-col gap-3">
              {['Home', 'All Products', 'New Arrivals', 'Bestsellers', 'Sale'].map((link) => (
                <Link key={link} href="/shop" className="text-body-sm text-[var(--color-brand-cream)] opacity-80 hover:opacity-100 transition-opacity">
                  {link}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3 - Support */}
          <div className="flex flex-col gap-4">
            <h4 className="text-caption text-white">Support</h4>
            <div className="flex flex-col gap-3">
              {['Contact Us', 'Shipping Info', 'Returns & Exchanges', 'FAQ', 'Size Guide'].map((link) => (
                <Link key={link} href="#" className="text-body-sm text-[var(--color-brand-cream)] opacity-80 hover:opacity-100 transition-opacity">
                  {link}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4 - Contact */}
          <div className="flex flex-col gap-4">
            <h4 className="text-caption text-white">Contact</h4>
            <div className="flex flex-col gap-3 text-body-sm text-[var(--color-brand-cream)] opacity-80">
              <a href="mailto:hello@classictote.com" className="hover:opacity-100 transition-opacity">hello@classictote.com</a>
              <a href="tel:+15551234567" className="hover:opacity-100 transition-opacity">+1 (555) 123-4567</a>
              <a 
                href={`https://wa.me/15551234567`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:opacity-100 transition-opacity mt-2"
              >
                <MessageCircle className="w-4 h-4" />
                Chat with us
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[var(--color-brand-cream)]/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-caption text-[var(--color-brand-cream)] opacity-50">
            &copy; 2026 Classic Tote. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-caption text-[var(--color-brand-cream)] opacity-50 hover:opacity-100 transition-opacity">
              Privacy Policy
            </Link>
            <Link href="#" className="text-caption text-[var(--color-brand-cream)] opacity-50 hover:opacity-100 transition-opacity">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
