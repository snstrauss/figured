# 08: Rate entries in a guided flow

**What to build:** Let a user open a focused rating card from their profile, save a fit rating, and move through the catalog one entry at a time. Show saved fit ratings on the nested home view and let the user revise a single entry from there.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [ ] The guided flow opens at the first unrated entry in catalog order and shows its category, name, and general description in the active language.
- [ ] Clicking or pressing 1–5 answers “How much does this describe you?” with 1 meaning “Doesn’t describe me” and 5 meaning “Describes me very well.” Save before advancing. Ignore key repeats, modified keys, and shortcuts inside editable controls.
- [ ] Back revisits the previous card in the current pass. Skip advances and preserves any previous rating. Unrated entries remain eligible on the next pass. At the end, offer a return home and indicate when all entries have been rated.
- [ ] Home displays the saved fit rating or unrated status. Its rating control opens that entry directly. Saving there returns to home.
- [ ] Failed saves keep the card and input available for retry. A pending save accepts only one submission. Keyboard focus moves to the new card after navigation.
- [ ] Ratings survive reopening the profile. Existing impact ratings and unrelated entries retain their data. Verify invalid ratings, overlapping writes, and profile isolation using the existing HTTP and file tests.

## References

[Guided fit rating specification](../guided-fit-rating.md). Start implementation only after Guy gives a direct instruction.
