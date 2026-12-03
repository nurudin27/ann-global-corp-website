 "use client";
import { createContext, useContext, useState } from "react";
type Lang = "EN" | "ID";
const Context = createContext<{lang:Lang;setLang:(v:Lang)=>void;t:(en:string,id:string)=>string}>({lang:"EN",setLang:()=>{},t:(en)=>en});
export function LanguageProvider({children}:{children:React.ReactNode}) {
  const [lang,setLang] = useState<Lang>("EN");
  const t = (en:string,id:string) => lang === "EN" ? en : id;
  return <Context.Provider value={{lang,setLang,t}}>{children}</Context.Provider>;
}
export const useLanguage = () => useContext(Context);
