 "use client";
import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { useLanguage } from "./language";
export default function ContactForm({ quotation = false }:{quotation?:boolean}) {
  const {t} = useLanguage();
  const [sent,setSent] = useState(false);
  function submit(e:React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = quotation ? "Product quotation request - ANN GLOBAL CORP" : "Business inquiry - ANN GLOBAL CORP";
    const body = [
      `Name: ${data.get("name")}`,`Company: ${data.get("company")}`,`Email: ${data.get("email")}`,
      `Country: ${data.get("country")}`,`Product / Requirement: ${data.get("product")}`,
      `Estimated Quantity: ${data.get("quantity")}`,`Message: ${data.get("message")}`
    ].join("\\n");
    window.location.href = `mailto:annglobalc@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  return <form className="inquiry-form" onSubmit={submit}>
    <div className="form-grid">
      <label>{t("Full name *","Nama lengkap *")}<input name="name" required placeholder={t("Your name","Nama Anda")}/></label>
      <label>{t("Company","Perusahaan")}<input name="company" placeholder={t("Company name","Nama perusahaan")}/></label>
      <label>{t("Business email *","Email bisnis *")}<input name="email" type="email" required placeholder="name@company.com"/></label>
      <label>{t("Country","Negara")}<input name="country" placeholder={t("Your country","Negara Anda")}/></label>
      <label>{t("Product / requirement *","Produk / kebutuhan *")}<input name="product" required placeholder={t("What are you looking for?","Produk yang Anda cari?")}/></label>
      <label>{t("Estimated quantity","Estimasi kuantitas")}<input name="quantity" placeholder={t("e.g. 1 x 40ft container","mis. 1 x kontainer 40ft")}/></label>
    </div>
    <label>{t("Tell us about your inquiry *","Ceritakan kebutuhan Anda *")}<textarea name="message" rows={5} required placeholder={t("Destination market, specifications, target price, timeline...","Negara tujuan, spesifikasi, target harga, jadwal...")}/></label>
    <button className="button button-dark form-submit" type="submit">{quotation ? t("Send quotation request","Kirim permintaan penawaran") : t("Send inquiry","Kirim pertanyaan")} <Send size={16}/></button>
    {sent && <p className="form-note"><CheckCircle2 size={16}/> {t("Your email application should open with your inquiry details. Please send the email to complete your request.","Aplikasi email akan terbuka dengan detail pertanyaan Anda. Silakan kirim email untuk menyelesaikan permintaan.")}</p>}
    <p className="form-disclaimer">{t("This form prepares an email in your email application. No information is stored on this website.","Form ini menyiapkan email melalui aplikasi email Anda. Tidak ada informasi yang disimpan di website ini.")}</p>
  </form>;
}
