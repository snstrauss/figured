import type { MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "../../shared/Button";
import { Translated } from "../../shared/Text";
import type { SymptomAssessment } from "../../shared/profile";
import { symptomTranslationKeys } from "./symptomTranslationKeys";

type SymptomRowProps = {
  assessment?: SymptomAssessment;
  symptomId: string;
  onOpenEntry: (id: string, opener: HTMLButtonElement) => void;
};

export function SymptomRow({
  assessment,
  symptomId,
  onOpenEntry,
}: SymptomRowProps) {
  const { t } = useTranslation();
  const rating = assessment?.fitRating;
  const name = t(symptomTranslationKeys(symptomId).name, { ns: "catalog" });
  const ratingText =
    rating === undefined
      ? t("workspace.unrated")
      : t("fitRating.saved", { rating });

  function openEntry(event: MouseEvent<HTMLButtonElement>) {
    onOpenEntry(symptomId, event.currentTarget);
  }

  return (
    <li className="flex flex-wrap items-start gap-2.5 border-b border-slate-100 py-3.5 last:border-0 sm:flex-nowrap sm:gap-4">
      <div className="min-w-36 flex-1 space-y-2">
        <SymptomSummary symptomId={symptomId} />
        <SavedExamples examples={assessment?.personalExamples ?? []} />
      </div>
      <Button
        variant="secondary"
        className="shrink-0 text-sm"
        onClick={openEntry}
        aria-label={t("fitRating.openEntry", { name, status: ratingText })}
      >
        {ratingText}
      </Button>
    </li>
  );
}

type SymptomSummaryProps = { symptomId: string };

function SymptomSummary({ symptomId }: SymptomSummaryProps) {
  const keys = symptomTranslationKeys(symptomId);
  return (
    <div className="min-w-0 flex-1 space-y-1">
      <Translated
        as="p"
        namespace="catalog"
        i18nKey={keys.name}
        className="font-medium"
      />
      <Translated
        as="p"
        namespace="catalog"
        i18nKey={keys.generalDescription}
        className="text-sm text-slate-500"
      />
    </div>
  );
}

function SavedExamples({ examples }: { examples: string[] }) {
  if (!examples.length) return null;
  return (
    <details className="space-y-2 text-sm">
      <summary className="cursor-pointer font-medium text-teal-800">
        <Translated i18nKey="fitRating.experience" />
      </summary>
      <div
        dir="auto"
        className="whitespace-pre-wrap wrap-anywhere rounded-lg bg-slate-50 p-3 text-slate-700"
      >
        {examples.join("\n\n")}
      </div>
    </details>
  );
}
