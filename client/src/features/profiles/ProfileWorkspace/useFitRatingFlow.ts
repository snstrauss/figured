import { useLayoutEffect, useRef, useState } from "react";
import type {
  AssessmentChanges,
  Catalog,
  Category,
  FitRating,
  Profile,
} from "../../../shared/profile";
import { profileErrorKey } from "../profilesApi";
import { useProfilesStore } from "../useProfilesStore";
import { isRated } from "./countRated";

type RatingEntry = { id: string; category: Category };
type RatingPass = {
  mode: "guided" | "single";
  entries: RatingEntry[];
  index: number;
};

function catalogEntries(catalog: Catalog): RatingEntry[] {
  return catalog.categories.flatMap((category) =>
    category.entryIds.map((id) => ({ id, category })),
  );
}

export function useFitRatingFlow(profile: Profile, catalog: Catalog) {
  const entries = catalogEntries(catalog);
  const saveAssessment = useProfilesStore((state) => state.saveAssessment);
  const [pass, setPass] = useState<RatingPass | null>(null);
  const [drafts, setDrafts] = useState(new Map<string, string>());
  const [saving, setSaving] = useState(false);
  const [errorKey, setErrorKey] = useState<string>();
  const [attemptedRating, setAttemptedRating] = useState<FitRating>();
  const pending = useRef(false);
  const homeOpener = useRef<HTMLButtonElement>(null);
  const entry = pass?.entries[pass.index];
  const assessment = entry && profile.symptoms[entry.id];

  const savedNote = assessment?.personalExamples?.join("\n\n") ?? "";

  useLayoutEffect(
    function restoreHomeFocus() {
      if (!pass) homeOpener.current?.focus();
    },
    [pass],
  );

  function start(opener: HTMLButtonElement) {
    homeOpener.current = opener;
    const unrated = entries.filter(({ id }) => !isRated(profile, id));
    setPass({ mode: "guided", entries: unrated, index: 0 });
  }

  function openEntry(
    id: string,
    category: Category,
    opener: HTMLButtonElement,
  ) {
    homeOpener.current = opener;
    setPass({ mode: "single", entries: [{ id, category }], index: 0 });
  }

  function changeNote(note: string) {
    if (!entry || pending.current) return;
    const next = new Map(drafts);
    if (note === savedNote) next.delete(entry.id);
    else next.set(entry.id, note);
    setDrafts(next);
  }

  function forgetDraft(id: string) {
    setDrafts((remaining) => {
      const next = new Map(remaining);
      next.delete(id);
      return next;
    });
  }

  function back() {
    if (!pass || pass.index === 0 || pending.current) return;
    setErrorKey(undefined);
    setAttemptedRating(undefined);
    setPass({ ...pass, index: pass.index - 1 });
  }

  async function saveEntry(id: string, fitRating?: FitRating) {
    const note = drafts.get(id);
    const changes: AssessmentChanges = {};
    if (fitRating !== undefined) changes.fitRating = fitRating;
    if (note !== undefined) changes.personalExperience = note;
    if (fitRating === undefined && note === undefined) return;
    await saveAssessment(profile.id, id, changes);
    if (note !== undefined) forgetDraft(id);
  }

  async function saveAndNavigate(
    action: () => Promise<void>,
    rating?: FitRating,
  ) {
    if (pending.current) return;
    pending.current = true;
    setSaving(true);
    setErrorKey(undefined);
    setAttemptedRating(rating);
    try {
      await action();
      setAttemptedRating(undefined);
    } catch (error) {
      setErrorKey(profileErrorKey(error as Error));
    } finally {
      pending.current = false;
      setSaving(false);
    }
  }

  function advance(rating?: FitRating) {
    if (!pass || !entry) return;
    void saveAndNavigate(async () => {
      await saveEntry(entry.id, rating);
      setPass(
        pass.mode === "single" ? null : { ...pass, index: pass.index + 1 },
      );
    }, rating);
  }

  function skip() {
    advance();
  }

  function retryRating() {
    advance(attemptedRating);
  }

  function returnHome() {
    void saveAndNavigate(async () => {
      for (const id of drafts.keys()) await saveEntry(id);
      setPass(null);
    });
  }

  return {
    pass,
    entry,
    selectedRating: attemptedRating ?? assessment?.fitRating,
    entries,
    saving,
    errorKey,
    start,
    openEntry,
    note: entry ? (drafts.get(entry.id) ?? savedNote) : "",
    changeNote,
    back: pass?.index ? back : undefined,
    skip: pass?.mode === "guided" ? skip : undefined,
    retry: errorKey && attemptedRating !== undefined ? retryRating : undefined,
    advance,
    returnHome,
  };
}
