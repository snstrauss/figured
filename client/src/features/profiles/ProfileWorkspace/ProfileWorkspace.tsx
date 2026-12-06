import type { MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import type { Catalog, Profile } from "../../../shared/profile";
import { Button } from "../../../shared/Button";
import { Translated } from "../../../shared/Text";
import { ProfileCategories } from "../../categories/ProfileCategories";
import { FitProgress } from "./FitProgress";
import { FitRatingCard, FitRatingEnd } from "./FitRatingCard";
import { countRated } from "./countRated";
import { useFitRatingFlow } from "./useFitRatingFlow";

type ProfileWorkspaceProps = { profile: Profile; catalog: Catalog };

function ProfileWorkspaceHeader({
  profile,
  catalog,
  total,
}: ProfileWorkspaceProps & { total: number }) {
  return (
    <section className="mb-8">
      <Translated as="p" className="eyebrow" i18nKey="workspace.eyebrow" />
      <h1 className="text-4xl font-semibold leading-tight tracking-tight wrap-anywhere">
        <bdi dir="auto">{profile.name}</bdi>
      </h1>
      <p className="mt-2.5 text-slate-500">
        <Translated
          i18nKey="workspace.summary"
          values={{
            entries: total,
            categories: catalog.categories.length,
          }}
        />
      </p>
    </section>
  );
}

export function ProfileWorkspace({ profile, catalog }: ProfileWorkspaceProps) {
  const { t } = useTranslation();
  const flow = useFitRatingFlow(profile, catalog);
  const total = flow.entries.length;
  const rated = countRated(
    profile,
    flow.entries.map(({ id }) => id),
  );

  function startRating(event: MouseEvent<HTMLButtonElement>) {
    flow.start(event.currentTarget);
  }

  return (
    <>
      <div hidden={flow.pass !== null}>
        <ProfileWorkspaceHeader
          profile={profile}
          catalog={catalog}
          total={total}
        />
        <section className="mb-6 grid gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6 sm:p-6">
          <FitProgress
            label={t("fitRating.overallProgress")}
            rated={rated}
            total={total}
            variant="overall"
          />
          <Button className="justify-self-start" onClick={startRating}>
            <Translated i18nKey="fitRating.start" />
          </Button>
        </section>
        <ProfileCategories
          profile={profile}
          catalog={catalog}
          onOpenEntry={flow.openEntry}
        />
      </div>
      {flow.pass &&
        (flow.entry ? (
          <FitRatingCard key={flow.entry.id} flow={flow} entry={flow.entry} />
        ) : (
          <FitRatingEnd flow={flow} rated={rated} />
        ))}
    </>
  );
}
