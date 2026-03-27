import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa6";

const footerSections = [
  {
    title: "Informations",
    links: [
      { name: "À Propos", href: "/about" },
      { name: "Notre Flotte", href: "/cars" },
      { name: "Carrières", href: "/careers" },
      { name: "Presse", href: "/press" },
    ],
  },
  {
    title: "Liens Rapides",
    links: [
      { name: "Tarifs", href: "/pricing" },
      { name: "Réserver", href: "/cars" },
      { name: "Lieux", href: "/locations" },
      { name: "Cartes Cadeaux", href: "/gift-cards" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Aide", href: "/help" },
      { name: "Confidentialité", href: "/privacy" },
      { name: "Conditions", href: "/terms" },
      { name: "Contact", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Section */}
          <div className="space-y-8">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative w-14 h-14 bg-white rounded-2xl p-1 group-hover:rotate-12 transition-all">
                <Image 
                  src="https://lecorailbleu.com/wp-content/uploads/2025/02/cropped-logo-removebg.png"
                  alt="Le Corail Bleu"
                  fill
                  className="object-contain p-1"
                />
              </div>
              <span className="text-2xl font-black tracking-tight italic uppercase leading-none">
                lecorailbleu
              </span>
            </Link>
            <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-xs italic">
              Services de location de voitures premium pour vos besoins professionnels et de loisirs en Algérie. 
              Plus de 10 ans d'excellence.
            </p>
            <div className="flex space-x-4">
              {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin].map((Icon, i) => (
                <Link
                  key={i}
                  href="#"
                  className="bg-white/5 p-3 rounded-xl hover:bg-accent hover:text-primary transition-all duration-300 border border-white/5"
                >
                  <Icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-black text-white uppercase tracking-[0.3em] mb-8 italic">{section.title}</h3>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-accent transition-all text-sm font-bold uppercase tracking-widest"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info Bar */}
        <div className="border-t border-white/10 pt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-slate-400">
          <div className="flex items-center space-x-4 group cursor-pointer hover:text-white transition-colors">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:border-accent group-hover:bg-accent/10 transition-all">
              <Phone className="w-5 h-5 text-accent" />
            </div>
            <span className="font-bold">+213 (0) 550 69 66 66</span>
          </div>
          <div className="flex items-center space-x-4 group cursor-pointer hover:text-white transition-colors">
             <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:border-accent group-hover:bg-accent/10 transition-all">
              <Mail className="w-5 h-5 text-accent" />
            </div>
            <span className="font-bold">contact@lecorailbleu.com</span>
          </div>
          <div className="flex items-center space-x-4 group cursor-pointer hover:text-white transition-colors">
             <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:border-accent group-hover:bg-accent/10 transition-all">
              <MapPin className="w-5 h-5 text-accent" />
            </div>
            <span className="font-bold">El Hamiz, Dar El Beida, Alger</span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-white/10 text-center text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">
          <p>
            © {new Date().getFullYear()} lecorailbleu. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
