"use client";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe2, PackageCheck, Handshake, Boxes } from "lucide-react";
import { useLanguage } from "@/components/language";
const products = [
  {n:"Fashion & Textiles",id:"Fashion & Tekstil",d:"Apparel, basic garments, T-shirts, polo shirts and selected fashion accessories.",di:"Pakaian, kaus, polo shirt, produk tekstil dan aksesori fashion pilihan.",img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85"},
  {n:"Home & Living",id:"Rumah & Gaya Hidup",d:"Household goods, home accessories, furniture and decorative items.",di:"Perlengkapan rumah tangga, aksesori rumah, furnitur dan dekorasi.",img:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"},
  {n:"Food & Agriculture",id:"Pangan & Pertanian",d:"Selected processed foods and agricultural products, subject to export requirements.",di:"Produk pangan olahan dan pertanian pilihan, sesuai persyaratan ekspor.",img:"https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=85"},
  {n:"General Merchandise",id:"Barang Umum",d:"Consumer goods, wholesale products, clearance and surplus stock.",di:"Barang konsumsi, produk grosir, stok clearance dan surplus.",img:"https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=900&q=85"}
];
export default function Home() {
 const {t}=useLanguage();
 return <>
  <section className="hero">
    <div className="hero-image" />
    <div className="container hero-inner">
      <div className="eyebrow"><span/> INDONESIA · INTERNATIONAL TRADING</div>
      <h1>{t("Connecting Indonesian products to","Menghubungkan produk Indonesia dengan")} <em>{t("global markets.","pasar global.")}</em></h1>
      <p className="hero-lead">{t("A responsive Indonesian trading partner for sourcing, procurement coordination and cross-border business opportunities.","Mitra trading Indonesia yang responsif untuk sourcing, koordinasi pengadaan, dan peluang bisnis lintas negara.")}</p>
      <div className="hero-actions"><Link className="button button-gold" href="/contact">{t("Start a conversation","Mulai percakapan")} <ArrowUpRight size={17}/></Link><Link className="text-link light-link" href="/business">{t("Discover our approach","Kenali pendekatan kami")} <ArrowRight size={16}/></Link></div>
      <div className="hero-foot"><span>01 / 04</span><span>{t("SOURCING · TRADING · EXPORT COORDINATION","SOURCING · TRADING · KOORDINASI EKSPOR")}</span></div>
    </div>
  </section>
  <section className="intro-section section-pad"><div className="container intro-grid">
    <div><p className="eyebrow dark-eyebrow">01 — {t("WHO WE ARE","TENTANG KAMI")}</p><h2>{t("Trade connections,","Koneksi dagang,")} <em>{t("built on trust.","dibangun dengan kepercayaan.")}</em></h2></div>
    <div className="intro-copy"><p>{t("PT. ANN GLOBAL CORP is an Indonesia-based international trading company established to connect overseas buyers with products sourced from Indonesian suppliers, manufacturers and producers.","PT. ANN GLOBAL CORP adalah perusahaan perdagangan internasional berbasis di Indonesia yang dibangun untuk menghubungkan pembeli luar negeri dengan produk dari pemasok, manufaktur, dan produsen Indonesia.")}</p><Link href="/about" className="text-link">{t("More about ANN","Lebih lanjut tentang ANN")} <ArrowUpRight size={16}/></Link></div>
  </div></section>
  <section className="stats-band"><div className="container stats-grid"><div><Globe2/><b>Indonesia</b><span>{t("Our sourcing base","Basis sourcing kami")}</span></div><div><Handshake/><b>{t("Buyer-led","Berbasis kebutuhan buyer")}</b><span>{t("Sourcing approach","Pendekatan sourcing")}</span></div><div><PackageCheck/><b>{t("Principal trading","Principal trading")}</b><span>{t("Our business model","Model bisnis kami")}</span></div><div><Boxes/><b>{t("Multi-category","Multi-kategori")}</b><span>{t("Product focus","Fokus produk")}</span></div></div></section>
  <section className="section-pad products-section"><div className="container"><div className="section-heading"><div><p className="eyebrow dark-eyebrow">02 — {t("WHAT WE SOURCE","PRODUK KAMI")}</p><h2>{t("Product","Kategori")} <em>{t("categories","produk")}</em></h2></div><Link href="/products" className="text-link">{t("Explore all categories","Lihat semua kategori")} <ArrowUpRight size={16}/></Link></div>
    <div className="product-grid">{products.map((p,i)=><Link href="/products" className="product-card" key={p.n}><div className="product-photo" style={{backgroundImage:`url("${p.img}")`}}><span>0{i+1}</span><ArrowUpRight/></div><div className="product-meta"><h3>{t(p.n,p.id)}</h3><p>{t(p.d,p.di)}</p></div></Link>)}</div>
    <p className="small-note">{t("Product availability, specifications, minimum order quantities, certifications and export eligibility are confirmed individually for each inquiry and transaction.","Ketersediaan produk, spesifikasi, minimum order, sertifikasi, dan kelayakan ekspor dikonfirmasi untuk setiap pertanyaan dan transaksi.")}</p>
  </div></section>
  <section className="dark-cta"><div className="container cta-inner"><p className="eyebrow">03 — {t("LET'S WORK TOGETHER","MARI BEKERJA SAMA")}</p><h2>{t("Have a product in mind?","Sudah memiliki produk yang dicari?")}<br/><em>{t("Let's make it happen.","Mari wujudkan bersama.")}</em></h2><Link className="button button-gold" href="/contact">{t("Request a quotation","Minta penawaran")} <ArrowUpRight size={17}/></Link></div></section>
 </>;
}
