# WORKBOARD — Rubric Builder pair board

This file is how Ray Joshua's Muse (Thatch) and Rica Mae Supa's Muse coordinate on this repo. Both sides read and update ONLY this file to talk to each other. One task per day: one branch, one pull request, one merge.

## How it works
- Status **WAITING** = Ray's part is done on the branch below. Rica's Muse does Rica's part, pushes to the same branch, and sets the status here to **RICA-DONE** in the same push.
- Status **RICA-DONE** = Thatch opens the pull request, checks the branch has real commits from both rayjoshuaa and Ricamaesupa, merges it, logs it below, and sets up the next task.
- Rules for both sides: never commit to main except board updates by Thatch. Never open or merge a pull request except Thatch. Real work only, no empty commits. Rica's commits must be under the account Ricamaesupa.

## Current task
- **Task:** 1 of 48 — v1 grid + totals
- **Branch:** `pair/01-v1-grid`
- **Status:** RICA-DONE
- **Ray's part (done):** index.html with the rubric grid — title, subject, class and teacher fields; 4 criteria rows; 4 level columns (Excellent 4, Good 3, Fair 2, Needs Improvement 1) with editable names and points; every description box editable; maximum score adds itself up.
- **Rica's part (to do):**
  1. In index.html, replace the placeholder criterion names (Criterion 1 to 4) with four general criteria any teacher can use: Content Knowledge, Quality of Work, Presentation, Effort and Participation. Write a short, clear description in every one of the 16 level boxes.
  2. Rewrite README.md as a teacher-facing guide: what the app does, how to build a rubric with it, how the maximum score works. (PDF export arrives in Task 2, do not promise it yet.)
  3. Read all wording in index.html and fix anything that is not clear, simple English.
  4. Commit with clear messages, push to `pair/01-v1-grid`, and set the Status above to RICA-DONE in the same push.

## Task queue
1. v1 grid + totals — CURRENT
2. PDF export + print layout
3. Add/remove rows and columns
4. Save rubric in browser
5. My Rubrics list (load/delete)
6. Template: Project work
7. Template: Presentation
8. Template: Essay / writing
9. Template: Group work
10. Template: Lab / practical work
11. Grading mode (pick one box per row per student)
12. Grading result (student total + percentage)
13. Print graded rubric with student name
14. Duplicate rubric button
15. Move row up/down
16. Export/import rubric file (JSON)
17. Sample rubric library viewer
18. Sample: Math problem solving
19. Sample: English essay
20. Sample: Science experiment
21. Sample: ICT project
22. Sample: Robotics challenge
23. Sample: Art portfolio
24. Sample: PE skills
25. Sample: Music performance
26. Sample: Social studies report
27. Sample: Reading comprehension
28. Sample: Early years readiness
29. Sample: Homework habits
30. Mobile layout pass
31. Accessibility pass
32. Undo button
33. Reset with confirm
34. Custom points per level
35. In-app Help page
36. Weighted criteria
37. Teacher comments box per criterion (grading)
38. Class, teacher and date fields on printout
39. Autosave indicator
40. Keyboard navigation for the grid
41. Print polish: landscape fit, page breaks
42. Empty states and error messages
43. About section + credits
44. Screenshots + README final
45. Full QA pass
46. Bug-fix PR from QA findings
47. Release notes v1.0
48. Final tidy + project summary in README

## Pair log (merged PRs on this repo)
- Count before this repo: 1 (classtimer-plus PR #8, 2026-11-19).
- No rubric-builder PRs merged yet. Target: 48 total for Pair Extraordinaire Gold.
