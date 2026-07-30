import { Info } from "lucide-react";

export default function InfoBox({ text }) {
  return (
    <div className="mt-6 flex items-start gap-3 rounded-2xl bg-lilac/40 p-5 dark:bg-navy/50 border border-lilac/20">
      <Info size={20} className="mt-0.5 shrink-0 text-blue dark:text-lilac" />
      <p className="text-[15px] leading-7 font-medium text-navy/90 dark:text-cream">
        {text}
      </p>
    </div>
  );
}