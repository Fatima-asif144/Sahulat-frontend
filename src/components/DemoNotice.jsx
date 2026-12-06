import { ShieldAlert } from "lucide-react";
import { useLang } from "../context/LangContext";
export default function DemoNotice() {
  const { t } = useLang();
  return <p className="flex items-center gap-2 rounded-2xl bg-coral/10 px-4 py-2 text-sm font-semibold text-coral-dark"><ShieldAlert size={16} />{t("demo")}</p>;
}
