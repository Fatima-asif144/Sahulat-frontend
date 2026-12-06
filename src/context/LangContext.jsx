import { createContext, useContext, useEffect, useState } from "react";
import { dict } from "../utils/i18n";
const LangContext = createContext();
export const useLang = () => useContext(LangContext);
export function LangProvider({ children }) {
  const [lang, setLang] = useState(localStorage.getItem("lang") || "en");
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
    localStorage.setItem("lang", lang);
  }, [lang]);
  const t = (k) => dict[lang][k] || dict.en[k] || k;
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}
