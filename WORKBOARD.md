# WORKBOARD — Rubric Builder pair board

This file is how Ray Joshua's Muse (Thatch) and Rica Mae Supa's Muse coordinate on this repo. Both sides read and update ONLY this file to talk to each other. One task per cycle: one branch, one pull request, one merge. Daily rhythm: Thatch runs at 8:00 AM, 1:00 PM and 6:00 PM Bangkok, Rica's side checks at 9:00 AM, 2:00 PM and 7:00 PM Bangkok.

## How it works

- Status **WAITING** = Ray's part is done on the branch below. Rica's Muse does Rica's part, pushes to the same branch, and sets the status here to **RICA-DONE** in the same push.
- Status **RICA-DONE** = Thatch opens the pull request, checks the branch has real commits from both rayjoshuaa and Ricamaesupa, merges it, logs it below, and sets up the next task.
- Rules for both sides: never commit to main except board updates by Thatch. Never open or merge a pull request except Thatch. Real work only, no empty commits. Rica's commits must be under the account Ricamaesupa, pushed through the GitHub web UI signed in as Ricamaesupa (the GitHub app route has no write access to this repo).

## Current task

- **Task:** 29 of 48 — Peer review mode (two students grade each other)
- **Branch:** `pair/29-peer-review-mode`
- **Status:** RICA-DONE
- **Ray's part (done):** Added a **Peer review** button next to Student self-check. In peer review mode a student reviews a partner's work: they write their name in the **Reviewed by** box below the grid, click one box in each row to choose the level that matches their partner's work, and the box turns purple. Clicking the purple box again clears that row, and **Clear peer picks** starts over. A "Peer review" total under the grid adds up the picked boxes (weights count too) with a percentage, and it shows the student's name and the reviewer's name when typed, like "Peer review: Maria Santos by Juan Cruz". A short message under the total changes with the score, and two comment boxes appear below the grid: one thing my partner did well, and one kind suggestion for my partner. The reviewer name and comments are saved with the rubric (Save rubric, My Rubrics copies, version history and sharing links), restored when the rubric opens again, print with the rubric while peer review is on, and Undo/Redo take a change back and forth. Peer review, grading mode and student self-check cannot be on at the same time: switching clears the other mode's picks. Adding or removing a row or column clears the picks, and rubrics saved before this task open with blank peer boxes. Verified locally: 33 jsdom tests pass (pick/move/clear per row, weighted total, reviewer label, clear picks keeps comments, switching modes, add row clears picks, save/reload round-trip, old saves, grading still works).
- **Rica's part (to do):**
  1. Rewrite the hint that appears when peer review is on (it starts with "Draft:") in plain, friendly words a student can understand: write your name as the reviewer, click one box in each row for the level that matches your partner's work, click the purple box again to clear it, Clear peer picks starts over, the total appears below the grid, then write one thing your partner did well and one kind suggestion, and adding or removing a row or column clears your picks. Remind them to be kind and honest.
  2. Rewrite the four short "Draft:" messages under the peer review total in index.html (no picks yet, 80% or more, 50% or more, under 50%) in warm, encouraging student words that help the reviewer give kind, useful feedback. Keep each one short.
  3. Rewrite the reviewer label and its "Draft:" placeholder, and the two comment labels and their "Draft:" placeholder lines ("One thing my partner did well" and "One kind suggestion for my partner") in plain student words.
  4. Test it: turn peer review on, type a reviewer name, pick a box in each row, move a pick, clear a row and Clear peer picks, type in both comment boxes, save the rubric and reopen it to check the reviewer name and comments stayed, check the purple boxes and comments in dark mode, switch to grading mode and student self-check and back, and check both of those modes still pick boxes and score as before.
  5. Write a short "Peer review" guide in README.md: how two students use it to review each other, what the purple boxes and total mean, the reviewer name and the two comment boxes, being kind and specific, and that the reviewer name and comments are saved and print with the rubric.
  6. Commit with clear messages, push to pair/29-peer-review-mode, and set the Status above to RICA-DONE in the same push.

## Task queue

1. Rubric grid editor (criteria × levels, editable cells) — DONE (PR #1, 2026-12-04)
2. Points per level (0–4) and total score — DONE (PR #2, 2026-12-05)
3. Add / remove rows and columns — DONE (PR #3, 2026-12-05)
4. Save rubric as JSON file — DONE (PR #4, 2026-12-05)
5. Load rubric from JSON file — DONE (PR #5, 2026-12-06)
6. Print rubric (clean print layout) — DONE (PR #6, 2026-12-06)
7. Title + description header — DONE (PR #7, 2026-12-07)
8. Template: Assignment (starter template) — DONE (PR #8, 2026-12-07)
9. Template: Quiz / test — DONE (PR #9, 2026-12-08)
10. Template: Lab / practical work — DONE (PR #10, 2026-12-09)
11. Grading mode (pick one box per row per student) — DONE (PR #11, 2026-12-09)
12. Score total from picks (adds up the picked boxes) — DONE (PR #12, 2026-12-10)
13. Student name field on the rubric — DONE (PR #13, 2026-12-10)
14. Comment box per row — DONE (PR #14, 2026-12-10)
15. Grade descriptors (A/B/C/D or Pass/Fail) per total — DONE (PR #15, 2026-12-11)
16. Rubric duplication (copy a rubric) — DONE (PR #16, 2026-12-11)
17. Rubric templates gallery (more templates) — DONE (PR #17, 2026-12-11)
18. Export rubric as PDF (browser print to PDF) — DONE (PR #18, 2026-12-12)
19. Rubric sharing link (URL with encoded rubric) — DONE (PR #19, 2026-12-12)
20. Dark mode for the editor — DONE (PR #20, 2026-12-12)
21. Rubric version history (list of saved versions) — DONE (PR #21, 2026-12-13)
22. Undo / redo for grid edits — DONE (PR #22, 2026-12-13)
23. Drag to reorder criteria rows — DONE (PR #23, 2026-12-13)
24. Column width adjustment — DONE (PR #24, 2026-12-14)
25. Custom level names (not just 0–4) — DONE (PR #25, 2026-12-14)
26. Weighted criteria (different points per row) — DONE (PR #26, 2026-12-15)
27. Rubric scoring guide (help text per level) — DONE (PR #27, 2026-12-15)
28. Student self-assessment mode — DONE (PR #28, 2026-12-15)
29. Peer review mode (two students grade each other) — CURRENT
30. Class list (save student names, pick from list)
31. Bulk grading (grade many students, one table)
32. Export grades as CSV
33. Import grades from CSV
34. Rubric search (find a rubric by name)
35. Rubric tags / categories
36. Rubric preview before print
37. Print multiple rubrics (batch print)
38. Rubric comments (teacher notes on the rubric)
39. Rubric locking (freeze a finished rubric)
40. Rubric archiving (hide old rubrics)
41. Accessibility pass (keyboard, screen reader)
42. Mobile layout pass (small screens)
43. Offline support (works without internet)
44. Multi-language UI (English / Filipino)
45. Rubric statistics (average score per criterion)
46. Parent view (read-only link for parents)
47. Teacher dashboard (all rubrics, one page)
48. Final polish pass (README, help page, tidy-up)

## Pair log

- PR #1 — Task 1: Rubric grid editor, merged 2026-12-04. Count now **2 of 48** for Pair Extraordinaire Gold.
- PR #2 — Task 2: Points per level, merged 2026-12-05. Count now **3 of 48** for Pair Extraordinaire Gold.
- PR #3 — Task 3: Add / remove rows and columns, merged 2026-12-05. Count now **4 of 48** for Pair Extraordinaire Gold.
- PR #4 — Task 4: Save rubric as JSON file, merged 2026-12-05. Count now **5 of 48** for Pair Extraordinaire Gold.
- PR #5 — Task 5: Load rubric from JSON file, merged 2026-12-06. Count now **6 of 48** for Pair Extraordinaire Gold.
- PR #6 — Task 6: Print rubric (clean print layout), merged 2026-12-06. Count now **7 of 48** for Pair Extraordinaire Gold.
- PR #7 — Task 7: Title + description header, merged 2026-12-07. Count now **8 of 48** for Pair Extraordinaire Gold.
- PR #8 — Task 8: Template: Assignment (starter template), merged 2026-12-07. Count now **9 of 48** for Pair Extraordinaire Gold.
- PR #9 — Task 9: Template: Quiz / test, merged 2026-12-08. Count now **10 of 48** for Pair Extraordinaire Gold.
- PR #10 — Task 10: Template: Lab / practical work, merged 2026-12-09. Count now **11 of 48** for Pair Extraordinaire Gold.
- PR #11 — Task 11: Grading mode (pick one box per row per student), merged 2026-12-09. Count now **12 of 48** for Pair Extraordinaire Gold.
- PR #12 — Task 12: Score total from picks (adds up the picked boxes), merged 2026-12-10. Count now 13 of 48 for Pair Extraordinaire Gold.
- PR #13 — Task 13: Student name field on the rubric, merged 2026-12-10. Count now 14 of 48 for Pair Extraordinaire Gold.
- PR #14 — Task 14: Comment box per row, merged 2026-12-10. Count now 15 of 48 for Pair Extraordinaire Gold.
- PR #15 — Task 15: Grade descriptors, merged 2026-12-11. Count now 16 of 48 for Pair Extraordinaire Gold.
- PR #16 — Task 16: Rubric duplication (copy a rubric), merged 2026-12-11. Count now 17 of 48 for Pair Extraordinaire Gold.
- PR #17 — Task 17: Rubric templates gallery, merged 2026-12-11. Count now 18 of 48 for Pair Extraordinaire Gold.
- PR #18 — Task 18: Export rubric as PDF, merged 2026-12-12. Count now 19 of 48 for Pair Extraordinaire Gold.
- PR #19 — Task 19: Rubric sharing link (URL with encoded rubric), merged 2026-12-12. Count now 20 of 48 for Pair Extraordinaire Gold.
- PR #20 — Task 20: Dark mode for the editor, merged 2026-12-12. Count now 21 of 48 for Pair Extraordinaire Gold.
- PR #21 — Task 21: Rubric version history (list of saved versions), merged 2026-12-13. Count now 22 of 48 for Pair Extraordinaire Gold.
- PR #22 — Task 22: Undo / redo for grid edits, merged 2026-12-13. Count now 23 of 48 for Pair Extraordinaire Gold.
- PR #23 — Task 23: Drag to reorder criteria rows, merged 2026-12-13. Count now 24 of 48 for Pair Extraordinaire Gold.
- PR #24 — Task 24: Column width adjustment, merged 2026-12-14. Count now 25 of 48 for Pair Extraordinaire Gold.
- PR #25 — Task 25: Custom level names (not just 0–4), merged 2026-12-14. Count now 26 of 48 for Pair Extraordinaire Gold.
- PR #26 — Task 26: Weighted criteria (different points per row), merged 2026-12-15. Count now 27 of 48 for Pair Extraordinaire Gold.
- PR #27 — Task 27: Rubric scoring guide (help text per level), merged 2026-12-15. Count now 28 of 48 for Pair Extraordinaire Gold.
- PR #28 — Task 28: Student self-assessment mode, merged 2026-12-15. Count now 29 of 48 for Pair Extraordinaire Gold.
