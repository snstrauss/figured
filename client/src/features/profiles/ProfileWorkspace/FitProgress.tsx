import { useTranslation } from "react-i18next";

type FitProgressProps = {
  label: string;
  rated: number;
  total: number;
  variant?: "category" | "overall";
};

export function FitProgress({
  label,
  rated,
  total,
  variant = "category",
}: FitProgressProps) {
  const { t } = useTranslation();
  const count = t("fitRating.progressCount", { rated, total });
  const overall = variant === "overall";
  return (
    <div
      className={
        overall
          ? "grid grid-cols-[1fr_auto] items-baseline gap-x-3 gap-y-2 text-sm"
          : "flex items-center gap-3 text-xs"
      }
    >
      {overall && <span className="font-medium text-slate-800">{label}</span>}
      <span
        className={
          overall
            ? "justify-self-end text-end tabular-nums text-slate-600"
            : "order-last shrink-0 tabular-nums text-slate-600"
        }
      >
        {count}
      </span>
      <progress
        className={
          overall
            ? "fit-progress col-span-2 h-2.5 text-teal-700"
            : "fit-progress h-1.5"
        }
        aria-label={label}
        aria-valuetext={count}
        value={rated}
        max={total || 1}
      />
    </div>
  );
}
