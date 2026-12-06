import { useEffect, useId, type ChangeEvent } from "react";
import { fitRatings, type FitRating } from "../../../shared/profile";
import { Button } from "../../../shared/Button";
import { Translated } from "../../../shared/Text";
import { symptomTranslationKeys } from "../../symptoms/symptomTranslationKeys";
import type { useFitRatingFlow } from "./useFitRatingFlow";

type RatingFlow = ReturnType<typeof useFitRatingFlow>;

function getShortcutRating(event: KeyboardEvent) {
  if (
    event.defaultPrevented ||
    event.repeat ||
    event.isComposing ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey
  )
    return;
  const target = event.target;
  if (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      target.closest("input, textarea, select, [role='textbox']"))
  )
    return;
  return fitRatings.find((rating) => String(rating) === event.key);
}

function useRatingShortcuts(onRate: (rating: FitRating) => void) {
  useEffect(
    function listenForRatings() {
      function handleKey(event: KeyboardEvent) {
        const rating = getShortcutRating(event);
        if (rating === undefined) return;
        event.preventDefault();
        onRate(rating);
      }
      window.addEventListener("keydown", handleKey);
      return () => window.removeEventListener("keydown", handleKey);
    },
    [onRate],
  );
}

function focusHeading(heading: HTMLHeadingElement | null) {
  heading?.focus();
}

export function FitRatingCard({
  flow,
  entry,
}: {
  flow: RatingFlow;
  entry: NonNullable<RatingFlow["entry"]>;
}) {
  const keys = symptomTranslationKeys(entry.id);
  useRatingShortcuts(flow.advance);
  return (
    <section className="mx-auto max-w-2xl space-y-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
      <header className="space-y-2">
        <Translated
          as="p"
          namespace="catalog"
          i18nKey={entry.category.name}
          className="text-sm font-semibold text-teal-800"
        />
        <h1
          ref={focusHeading}
          tabIndex={-1}
          className="text-3xl font-semibold focus:outline-none"
        >
          <Translated namespace="catalog" i18nKey={keys.name} />
        </h1>
        <Translated
          as="p"
          namespace="catalog"
          i18nKey={keys.generalDescription}
          className="leading-relaxed text-slate-600"
        />
      </header>
      <RatingScale
        selected={flow.selectedRating}
        disabled={flow.saving}
        onRate={flow.advance}
      />
      <PersonalExperience
        value={flow.note}
        disabled={flow.saving}
        onChange={flow.changeNote}
      />
      <RatingFeedback errorKey={flow.errorKey} saving={flow.saving} />
      <RatingNavigation
        saving={flow.saving}
        returnHome={flow.returnHome}
        back={flow.back}
        skip={flow.skip}
        retry={flow.retry}
      />
    </section>
  );
}

function RatingScale({
  selected,
  disabled,
  onRate,
}: {
  selected?: FitRating;
  disabled: boolean;
  onRate: (rating: FitRating) => void;
}) {
  return (
    <fieldset disabled={disabled} className="space-y-3">
      <legend className="mb-2 font-semibold">
        <Translated i18nKey="fitRating.question" />
      </legend>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
        {fitRatings.map((rating) => (
          <Button
            key={rating}
            variant={rating === selected ? "primary" : "secondary"}
            aria-pressed={rating === selected}
            className="flex h-full flex-col items-center gap-1 px-2 text-center disabled:opacity-60"
            onClick={() => onRate(rating)}
          >
            <span className="text-lg font-semibold">{rating}</span>{" "}
            {rating === 1 && (
              <Translated i18nKey="fitRating.low" className="text-xs" />
            )}
            {rating === 5 && (
              <Translated i18nKey="fitRating.high" className="text-xs" />
            )}
          </Button>
        ))}
      </div>
    </fieldset>
  );
}

function PersonalExperience({
  value,
  disabled,
  onChange,
}: {
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
}) {
  const id = useId();
  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    onChange(event.currentTarget.value);
  }
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium">
        <Translated i18nKey="fitRating.optionalExperience" />
      </label>
      <textarea
        id={id}
        dir="auto"
        rows={4}
        value={value}
        readOnly={disabled}
        onChange={handleChange}
        className="block w-full rounded-lg border border-slate-300 p-3 text-sm"
      />
    </div>
  );
}

function RatingFeedback({
  errorKey,
  saving,
}: {
  errorKey?: string;
  saving: boolean;
}) {
  if (errorKey)
    return (
      <Translated
        as="p"
        role="alert"
        i18nKey={errorKey}
        className="text-sm text-rose-800"
      />
    );
  if (saving)
    return (
      <Translated
        as="p"
        role="status"
        i18nKey="fitRating.saving"
        className="text-sm text-slate-600"
      />
    );
  return null;
}

function RatingNavigation({
  saving,
  returnHome,
  back,
  skip,
  retry,
}: {
  saving: boolean;
  returnHome: () => void;
  back?: () => void;
  skip?: () => void;
  retry?: () => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {retry && (
        <Button onClick={retry}>
          <Translated i18nKey="common.retry" />
        </Button>
      )}
      <Button variant="secondary" disabled={saving} onClick={returnHome}>
        <Translated i18nKey="fitRating.home" />
      </Button>
      {back && (
        <Button variant="secondary" disabled={saving} onClick={back}>
          <Translated i18nKey="fitRating.back" />
        </Button>
      )}
      {skip && (
        <Button variant="secondary" disabled={saving} onClick={skip}>
          <Translated i18nKey="fitRating.skip" />
        </Button>
      )}
    </div>
  );
}

export function FitRatingEnd({
  flow,
  rated,
}: {
  flow: RatingFlow;
  rated: number;
}) {
  const total = flow.entries.length;
  const title =
    total === 0 ? "empty" : rated === total ? "complete" : "passComplete";
  return (
    <section className="mx-auto max-w-2xl space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
      <h1
        ref={focusHeading}
        tabIndex={-1}
        className="text-3xl font-semibold focus:outline-none"
      >
        <Translated i18nKey={`fitRating.${title}`} />
      </h1>
      {title === "passComplete" && (
        <Translated as="p" i18nKey="fitRating.resumeHint" />
      )}
      <RatingFeedback errorKey={flow.errorKey} saving={flow.saving} />
      <RatingNavigation
        saving={flow.saving}
        returnHome={flow.returnHome}
        back={flow.back}
      />
    </section>
  );
}
