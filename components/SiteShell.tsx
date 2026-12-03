 "use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight, Globe2 } from "lucide-react";
import { LanguageProvider, useLanguage } from "./language";

function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const links = [
    ["/", t("Home", "Beranda")],
    ["/about", t("About", "Tentang")],
    ["/business", t("Business", "Bisnis")],
    ["/products", t("Products", "Produk")],
    ["/sourcing", t("Sourcing", "Pengadaan")],
    ["/contact", t("Contact", "Kontak")]
  ];
  return <header className="site-header">
    <div className="nav-wrap">
      <Link href="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-mark"><i/><i/><i/></span>
        <span className="brand-copy"><b>ANN GLOBAL CORP</b><small>INTERNATIONAL TRADING COMPANY</small></span>
      </Link>
      <button className="mobile-toggle" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav className={open ? "nav-links is-open" : "nav-links"}>
        {links.map(([href, label]) => <Link key={href} href={href} className={pathname === href ? "active" : ""} onClick={() => setOpen(false)}>{label}</Link>)}
        <button className="language-switch" onClick={() => setLang(lang === "EN" ? "ID" : "EN")}><Globe2 size={15}/>{lang}<span className="switch-caret">⌄</span></button>
        <Link className="nav-cta" href="/contact" onClick={() => setOpen(false)}>{t("Get in touch", "Hubungi kami")} <ArrowUpRight size={15}/></Link>
      </nav>
    </div>
  </header>;
}
function Footer() {
  const { t } = useLanguage();
  return <footer className="footer">
    <div className="footer-main">
      <div><Link href="/" className="brand footer-brand"><span className="brand-mark"><i/><i/><i/></span><span className="brand-copy"><b>ANN GLOBAL CORP</b><small>INTERNATIONAL TRADING COMPANY</small></span></Link><p>{t("Connecting Indonesian products to global markets.", "Menghubungkan produk Indonesia dengan pasar global.")}</p></div>
      <div><h4>{t("Explore", "Jelajahi")}</h4><Link href="/about">{t("About us", "Tentang kami")}</Link><Link href="/business">{t("Business model", "Model bisnis")}</Link><Link href="/products">{t("Product categories", "Kategori produk")}</Link></div>
      <div><h4>{t("Contact", "Kontak")}</h4><a href="mailto:annglobalc@gmail.com">annglobalc@gmail.com</a><a href="tel:+6287883425241">+62 878-8342-5241</a><span>Mundu, Cirebon, Indonesia</span></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} PT. ANN GLOBAL CORP. {t("All rights reserved.", "Hak cipta dilindungi.")}</span><span>Indonesia · Global Trade</span></div>
  </footer>;
}
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return <LanguageProvider><Header/><main>{children}</main><Footer/><a className="whatsapp-float" href="https://wa.me/6287883425241" target="_blank" rel="noreferrer" aria-label="WhatsApp ANN GLOBAL CORP">WA</a></LanguageProvider>;
}
