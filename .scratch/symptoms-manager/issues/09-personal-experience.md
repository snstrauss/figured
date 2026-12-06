# 09: Capture and review personal experience

**What to build:** Let a user jot down an optional example on a rating card and read it later by expanding the entry on the nested home view.

**Blocked by:** 08: Rate entries in a guided flow.

**Status:** ready-for-agent

- [ ] The card displays the entry’s saved personal experience in a free-text field. Pressing 1–5 in that field types normally.
- [ ] A rating saves with any edited personal experience. Skipping or explicitly returning home saves edited notes and preserves the current rating. Back keeps the draft available within the current pass.
- [ ] A failed save leaves the draft available for retry. Saving a rating without touching the notes preserves existing personal experience.
- [ ] The nested home view lets the user expand the entry to read saved personal experience alongside the selected rating. A notes-only save leaves the entry unrated.
- [ ] Verify that a note saved without a rating and a note saved with a rating both survive reopening the profile.

## References

[Guided fit rating specification](../guided-fit-rating.md). Start implementation only after Guy gives a direct instruction.
