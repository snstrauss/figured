import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Activity,
  BookOpen,
  Clock3,
  Heart,
  Layers,
  ListTodo,
  Moon,
  Repeat2,
  ScanEye,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { FitProgress } from "../profiles/ProfileWorkspace/FitProgress";
import { countRated } from "../profiles/ProfileWorkspace/countRated";
import type { OpenRatingEntry } from "./ProfileCategories";
import { cva } from "class-variance-authority";
import { Translated } from "../../shared/Text";
import type { Category, ColorKey, Profile } from "../../shared/profile";
import { SymptomRow } from "../symptoms/SymptomRow";

const categoryVariants = cva(
  "overflow-clip rounded-xl border border-slate-200",
  {
    variants: {
      colorKey: {
        blue: "text-blue-700 bg-blue-50",
        teal: "text-teal-700 bg-teal-50",
        violet: "text-violet-700 bg-violet-50",
        rose: "text-rose-700 bg-rose-50",
        indigo: "text-indigo-700 bg-indigo-50",
        orange: "text-orange-700 bg-orange-50",
        slate: "text-slate-700 bg-slate-50",
        green: "text-green-700 bg-green-50",
        amber: "text-amber-700 bg-amber-50",
      } satisfies Record<ColorKey, string>,
    },
  },
);

const categoryIcons: Partial<Record<string, LucideIcon>> = {
  "category-01": ListTodo,
  "category-02": ScanEye,
  "category-03": Clock3,
  "category-04": Heart,
  "category-05": UsersRound,
  "category-06": Repeat2,
  "category-07": Moon,
  "category-08": Activity,
  "category-10": BookOpen,
};

type CategorySectionProps = {
  profile: Profile;
  category: Category;
  onOpenEntry: OpenRatingEntry;
};

export function CategorySection({
  profile,
  category,
  onOpenEntry,
}: CategorySectionProps) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);
  const entriesId = useId();
  const { entryIds } = category;
  const name = t(category.name, { ns: "catalog" });

  function toggle() {
    setExpanded(!expanded);
  }

  return (
    <div className={categoryVariants({ colorKey: category.colorKey })}>
      <CategoryHeading
        category={category}
        expanded={expanded}
        entriesId={entriesId}
        onToggle={toggle}
      />
      <div className="max-w-lg ps-10 pe-4 pb-3 sm:ps-13 sm:pe-6">
        <FitProgress
          label={t("fitRating.categoryProgress", { category: name })}
          rated={countRated(profile, entryIds)}
          total={entryIds.length}
        />
      </div>
      <div id={entriesId} hidden={!expanded}>
        {expanded && (
          <CategoryEntries
            profile={profile}
            category={category}
            onOpenEntry={onOpenEntry}
          />
        )}
      </div>
    </div>
  );
}

type CategoryHeadingProps = {
  category: Category;
  expanded: boolean;
  entriesId: string;
  onToggle: () => void;
};

function CategoryHeading({
  category,
  expanded,
  entriesId,
  onToggle,
}: CategoryHeadingProps) {
  const Icon = categoryIcons[category.id] ?? Layers;

  return (
    <button
      type="button"
      aria-expanded={expanded}
      aria-controls={entriesId}
      onClick={onToggle}
      className="group flex w-full cursor-pointer items-center gap-2 px-4 pt-4 pb-2 text-start focus-visible:outline-offset-[-3px] sm:gap-3 sm:px-6"
    >
      <Icon aria-hidden="true" className="size-4 shrink-0" />
      <Translated
        namespace="catalog"
        i18nKey={category.name}
        className="flex-1 font-semibold"
      />
      <span
        aria-hidden="true"
        className="ms-1.5 size-2 shrink-0 rotate-45 border-e-2 border-b-2 border-current group-aria-expanded:rotate-225"
      />
    </button>
  );
}

function CategoryEntries({
  profile,
  category,
  onOpenEntry,
}: CategorySectionProps) {
  function openEntry(id: string, opener: HTMLButtonElement) {
    onOpenEntry(id, category, opener);
  }

  return (
    <div className="bg-white px-4 sm:px-6">
      {category.entryIds.length ? (
        <ul>
          {category.entryIds.map((symptomId) => (
            <SymptomRow
              key={symptomId}
              assessment={profile.symptoms[symptomId]}
              symptomId={symptomId}
              onOpenEntry={openEntry}
            />
          ))}
        </ul>
      ) : (
        <Translated
          as="p"
          className="py-5 text-slate-500"
          i18nKey="workspace.emptyCategory"
        />
      )}
    </div>
  );
}
