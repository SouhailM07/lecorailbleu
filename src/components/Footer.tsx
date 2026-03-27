import Link from "next/link";
import { Car, Mail, Phone, MapPin } from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa6";

const footerSections = [
  {
    title: "Company Info",
    links: [
      { name: "About Us", href: "/about" },
      { name: "Our Fleet", href: "/cars" },
      { name: "Careers", href: "/careers" },
      { name: "Press", href: "/press" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { name: "Pricing", href: "/pricing" },
      { name: "Book Now", href: "/cars" },
      { name: "Locations", href: "/locations" },
      { name: "Gift Cards", href: "/gift-cards" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Help Center", href: "/help" },
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Contact Us", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-accent p-2 rounded-xl">
                <Car className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                Auto<span className="text-accent">Hire</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-slate-400 text-sm leading-relaxed max-w-xs">
              Premium car rental services for your business and leisure needs.
              Choosing from our wide range of premium vehicles.
            </p>
            <div className="flex space-x-4">
              {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin].map(
                (Icon, i) => (
                  <Link
                    key={i}
                    href="#"
                    className="bg-secondary p-2 rounded-lg hover:bg-accent transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </Link>
                ),
              )}
            </div>
          </div>

          {/* Links Sections */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-lg font-bold mb-6 italic">{section.title}</h3>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-accent transition-colors text-sm"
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
        <div className="border-t border-slate-800 pt-8 mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-slate-400">
          <div className="flex items-center space-x-3">
            <Phone className="w-5 h-5 text-accent" />
            <span>+1 (555) 000-0000</span>
          </div>
          <div className="flex items-center space-x-3">
            <Mail className="w-5 h-5 text-accent" />
            <span>support@autohire.com</span>
          </div>
          <div className="flex items-center space-x-3">
            <MapPin className="w-5 h-5 text-accent" />
            <span>123 Mobility Blvd, San Francisco, CA</span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
          <p>
            © {new Date().getFullYear()} AutoHire Car Rentals. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
