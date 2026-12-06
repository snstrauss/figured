# Guided fit rating

Status: ready-for-agent

## Problem Statement

I recognize parts of my experience in the base list, but browsing the full tree can make it hard to decide where to start or remember what I have already considered. I want to work through one entry at a time, capture examples when they come to mind, and have a personal map to refer to at my first ADHD appointment.

## Solution

Add a guided flow within the selected profile. Each card asks how well one entry describes me. A click or number key records a fit rating and moves on. The existing nested view remains home and shows my choices, optional personal experience, and progress for each category and the profile as a whole.

## User Stories

1. As a user, I want to start rating from my profile home, so that I can choose between guided rating and browsing.
2. As a user, I want to begin with the first unrated entry in catalog order, so that I can resume without remembering my place.
3. As a user, I want to see one entry with its category, name, and general description, so that I can focus on what it describes.
4. As a user, I want a fit rating from 1 to 5, so that I can express how closely the entry describes my experience.
5. As a user, I want five visible rating controls and the matching number-key shortcuts, so that I can use a pointer or keyboard.
6. As a user, I want a rating to save and advance automatically, so that I can keep moving without pressing Next.
7. As a user, I want to skip an entry and return to it in a later pass, so that I can think about it without interrupting the session.
8. As a user, I want to go back to the previous card, so that I can reconsider an answer.
9. As a user, I want to add optional personal experience while an entry is in front of me, so that I can capture a specific example when I remember it.
10. As a user, I want number keys to type normally in the personal experience field, so that dates and quantities stay in my notes.
11. As a user, I want to add a note when skipping a rating, so that I can record a thought before deciding how closely the entry fits.
12. As a user, I want my input to remain on screen if a save fails, so that I can retry without re-entering my work.
13. As a user, I want to see each saved rating from my nested home view, so that I can review my choices without opening the guided flow.
14. As a user, I want to expand an entry to read its personal experience, so that I can refer to concrete examples while reviewing my answers.
15. As a user, I want to click an entry’s rating on home to open that card directly, so that I can update a single answer and return home.
16. As a user, I want progress bars for each category and the whole profile, so that I can see how much I have covered.
17. As a user, I want a rating of 1 to count toward progress while a skipped entry or notes alone leave it unrated, so that progress reflects the decisions I have made.
18. As a user, I want saved ratings and notes to survive reopening the app and remain specific to my profile, so that I can prepare over several sessions.
19. As a user with existing impact ratings, I want them to retain their original meaning, so that they do not appear as fit ratings or count toward fit progress.

## Implementation Decisions

- A fit rating answers “How much does this describe you?” Its endpoints are 1, “Doesn’t describe me,” and 5, “Describes me very well.” Use the same question for difficulties and coping strategies. Store the fit rating alongside any existing impact rating for the same stable entry ID.
- The selected profile opens on the nested home view. Build the guided queue from the currently unrated entries in catalog order when entering the flow, so rating a card does not remove it from Back navigation during that pass. Skipped entries remain eligible the next time the flow opens. Offer a return to home at the end of the pass and communicate when every entry has a fit rating.
- Render the active catalog language and direction. Visible rating buttons and number keys 1–5 use the same save action. Ignore key repeats, shortcuts with modifiers, and number keys when focus is in an editable control. Keep keyboard focus on the new card after navigation.
- A rating saves with any edited personal experience. Skip moves forward after saving edited personal experience and preserves any rating already on that card. Keep an unsaved draft available when navigating Back within the flow. Save edited personal experience when explicitly returning home. On failure, keep the current card and its draft available for retry. Prevent a second submission while a save is pending.
- Preserve the existing per-entry personal experience when the field is untouched. Save changes to the selected profile and entry only. Use the profile file's atomic save boundary and protect unrelated entry data from overlapping writes. Update visible progress only after a successful save.
- The nested home view displays each current entry’s fit rating or unrated status and lets users expand the entry to read any personal experience. Its rating control opens that card directly, and saving a rating there returns to home.
- The numerator on each progress bar is the count of entries with fit ratings. The denominator is the count of current catalog entries within that category or the whole profile. Derive both from the active catalog and the selected profile, including after reopening.

## Testing Decisions

- Reuse the previously agreed browser-to-file seam with a local server and temporary profile storage. Demonstrate number-key and pointer submission, typing a digit in notes, Back, Skip and resume, one-entry editing, home review, and category and total progress after reopening. Check keyboard focus, English and Hebrew layout, and visible save failure behavior.
- Extend the existing Node HTTP and profile-file tests for valid and invalid ratings, notes-only saves, preservation of legacy impact ratings and sibling entries, overlapping writes, and isolation across profiles.
- Use the existing client tests with simulated HTTP for focus, interaction, and failure behavior when they offer a faster check. Assert what a user can see or do, and report simulated client checks separately from real browser-to-file verification.

## Out of Scope

- Separate appointment summary or export, aggregate score, and clinical interpretation.
- Editing catalog names or descriptions, changing category membership or order, or adding archive and search behavior as part of this flow.

## Further Notes

The earlier rating spec uses impact as the scale. Guided rating and the nested home review use fit. Existing impact data remains available in profile storage. This document and its tickets are planning artifacts. Wait for Guy’s direct instruction before starting implementation.
