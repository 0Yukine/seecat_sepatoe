import { Instagram, MapPin, Phone, Clock, Sparkles } from "lucide-react";
import { SITE, waLink } from "@/lib/site";

export function Footer() {
  return (
    <footer id="kontak" className="bg-foreground text-background pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                <Sparkles className="w-5 h-5" strokeWidth={2.5} />
              </div>
              <div>
                <div className="font-display font-bold">Seecat</div>
                <div className="text-[10px] tracking-[0.2em] opacity-60">SEPATOE</div>
              </div>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Jasa cuci dan perawatan sepatu profesional. Bersih, aman, dan berkualitas.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-base">Navigasi</h4>
            <ul className="space-y-2 text-sm opacity-75">
              <li>
                <a href="#beranda" className="hover:opacity-100 hover:text-primary-glow">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#layanan" className="hover:opacity-100 hover:text-primary-glow">
                  Layanan
                </a>
              </li>
              <li>
                <a href="#galeri" className="hover:opacity-100 hover:text-primary-glow">
                  Galeri
                </a>
              </li>
              <li>
                <a href="#testimoni" className="hover:opacity-100 hover:text-primary-glow">
                  Testimoni
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:opacity-100 hover:text-primary-glow">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-base">Kontak</h4>
            <ul className="space-y-3 text-sm opacity-80">
              <li className="flex gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary-glow" />
                {SITE.address}
              </li>
              <li className="flex gap-2">
                <Phone className="w-4 h-4 mt-0.5 shrink-0 text-primary-glow" />
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-glow"
                >
                  +{SITE.whatsapp}
                </a>
              </li>
              <li className="flex gap-2">
                <Instagram className="w-4 h-4 mt-0.5 shrink-0 text-primary-glow" />
                <a
                  href={`https://instagram.com/${SITE.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-glow"
                >
                  @{SITE.instagram}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-base">Jam Operasional</h4>
            <p className="text-sm opacity-80 flex gap-2">
              <Clock className="w-4 h-4 mt-0.5 shrink-0 text-primary-glow" />
              {SITE.hours}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 text-center text-xs opacity-60">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
