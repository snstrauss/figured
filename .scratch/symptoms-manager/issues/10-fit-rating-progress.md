# 10: Show category and overall rating progress

**What to build:** Show users how much of the catalog they have rated in the selected profile, with a progress bar in each category and an overall progress bar on the nested home view.

**Blocked by:** 08: Rate entries in a guided flow.

**Status:** ready-for-agent

- [ ] Each progress bar has an accessible label and shows the saved fit rating count out of the current entry count for its category or the whole catalog.
- [ ] Every fit rating from 1 to 5 counts once. Skipped entries, notes alone, and existing impact ratings leave the fit rating count unchanged.
- [ ] Progress reflects successful saves and remains correct after reopening the profile. A failed save or revising an existing fit rating leaves the count unchanged.

## References

[Guided fit rating specification](../guided-fit-rating.md). Start implementation only after Guy gives a direct instruction.
