import { FileText, CheckCircle2, XCircle } from "lucide-react";


export function DocumentItem({ title, document, uploaded, onClick }) {
  return (
    <div
      onClick={uploaded ? onClick : undefined}
      className={`flex items-center justify-between rounded-xl border border-lilac/50 bg-cream/50 p-4 transition-all dark:bg-navy/30 ${
        uploaded ? "cursor-pointer hover:bg-lilac/30 hover:shadow-md" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-lilac/30 p-2">
          <FileText size={20} className="text-navy dark:text-cream" />
        </div>

        <span className="font-medium text-navy dark:text-cream">{title}</span>
      </div>

      {uploaded ? (
        <span className="flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-600">
          <CheckCircle2 size={15} />
          UPLOADED
        </span>
      ) : (
        <span className="flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-500">
          <XCircle size={15} />
          MISSING
        </span>
      )}
    </div>
  );
}

export function InfoItem({ label, value }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-dark dark:text-navy">
        {label}
      </p>

      <p className="mt-2 text-sm font-semibold text-navy dark:text-cream">
        {value || "-"}
      </p>
    </div>
  );
}