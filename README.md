# Rubric Builder

A free, simple rubric maker for teachers. Build a grading rubric in your browser, then print it or save it.

## What it does

- Make a rubric with criteria (the things you grade) and levels (Excellent, Good, Fair, Needs Improvement), or start from a ready-made template.
- Write a short description for each level, so students know what each grade means.
- Give each level points. The app adds up the maximum score for you.
- Save your rubrics, grade one student or the whole class, then print, export as PDF, or share a link. The **Project summary** below and the **Help and about** box at the bottom of the page give the full picture.

## Project summary

Rubric Builder is a free, general rubric maker for teachers, made by Ray Joshua and Rica Mae Supa. It runs in your browser with no sign-up, so you can start right away: build a rubric from one of the ready-made templates or from scratch, set your criteria, levels, points and weights, and write in plain words what each level looks like.

Save copies in **My Rubrics** and find them again with search and tags; archive old rubrics, lock a finished one, and keep earlier versions in the version history. Grade one student in grading mode, let students do a self-check or review a partner's work, or grade the whole class in one table with your class list, bulk grading and class statistics. When you are done, print the rubric, export it as a PDF, copy a sharing link for another teacher, or send parents a read-only view.

Rubric Builder also has a teacher dashboard that shows everything you have saved on one page, dark mode, English and Filipino, keyboard and screen reader support, a phone-friendly layout, and offline use after your first visit. Your saved rubrics, class list and grades stay in your browser only — nothing is uploaded, and your class list and bulk grades are never put into a sharing or parent view link.

Final tested on 2026-12-22: opened the page fresh, loaded a template, saved a copy in My Rubrics, graded a student and checked the total, checked the teacher dashboard counts updated, switched the language to Filipino and back to English, and read through the Help and about box at the bottom of the page to check it is clear and does not print. No problems found.

## How to build a rubric

1. Open `index.html` in your browser.
2. Type a title, subject, class, your name, and the student's name at the top.
3. Rename the criteria to match what you are grading, for example Content Knowledge or Presentation.
4. Write a short description in each box to say what that level looks like.
5. Change the level names or points if you want different ones.
6. Print it or save it as a PDF when you are done (see below).

## Student name

- Type the student's name in the **Student name** box at the top of the rubric, under Subject, Class and Teacher.
- The name shows on the printout with the rest of the rubric, so each printed copy is marked with who it is for.
- In grading mode, the name shows next to the score — for example "Student score: Maria Santos". Clear the name and the line goes back to plain "Student score".
- The name is saved with the rubric. It comes back when you open the page again, and it is kept in a saved copy in My Rubrics.
- Loading a template clears the name, so you start fresh for the next student.

Tested on 2026-12-10: typed a student name, turned grading mode on and the score line showed the name, picked one box in each row and the total still added up to 10 of 16 points (63%), changed the name and the score line updated right away, cleared the name and the line went back to plain "Student score", saved the rubric and opened the page again and the name came back, saved a copy in My Rubrics and the name was kept, and loaded the Lab / practical work template and the name cleared. No problems found.

## Class list

- Type your students' names in the **Class list** section, in the **Your students' names** box — one name on each line, like the examples shown in the box. Names separated by commas or semicolons also work.
- Click **Save class list**. Blank lines and repeated names are removed for you, and up to 100 names are kept.
- To use a name on the rubric, choose it from the **Choose a student...** list, or click **Use** next to the name in the saved list. The name goes into the **Student name** box above the grid, so it shows with the grading, self-check and peer review totals and prints with the rubric. Typing a saved name by hand also selects it in the list.
- Click **Remove** next to a name to take one student off the list, or **Clear class list** to remove everyone (you will be asked to confirm first).
- Your class list stays in this browser only. It is not saved inside the rubric and it is not sent in a sharing link, so your students' names stay with you. Choosing a student can be taken back with **Undo** and brought back with **Redo**.

Tested on 2026-12-16: typed student names one on each line with a repeated name and names separated by commas, saved the list and the repeat was removed; chose a student from the list and the Student name box filled in; clicked Use next to another name; turned grading mode on and the name showed with the total; removed one name; opened the page again and the list was still there; checked the section in dark mode; and checked peer review still works. No problems found.

## Bulk grading

- Save your students in the **Class list** section above first, then click **Build from class list** in the **Bulk grading** section. You get one table with a row for every student and a column for each criterion in your rubric. If no class list is saved yet, you get three blank rows where you can type names yourself.
- In each box, choose the level that fits that student for that criterion. Each choice shows the level name and its points.
- Each student's **Total**, **%** and **Grade** update as you pick. Weights and level points count the same way as in grading mode, and the grade letter shows only when every criterion is picked for that student — a partly picked student shows no grade yet.
- Under the table you can see how many students are fully graded so far and the class average for those students.
- Click **Add student** for one more blank row, or **Remove** at the end of a row to take that student off the table.
- Click **Build from class list** again any time to refresh the student names and criterion columns — picks that still match are kept.
- Your bulk grades stay in this browser only. They are not saved inside the rubric and are not sent in a sharing link, so your students' grades stay with you. Click **Clear bulk grades** to remove the whole table (you will be asked to confirm first).

Tested on 2026-12-16: saved a class list with a few students, built the bulk table, picked levels for two students and their totals, percentages and grades were right, left one student partly picked and no grade showed yet, checked the summary count and class average, added a student row and typed a name, removed one row, opened the page again and the table was still there, changed a criterion weight and the bulk totals updated, checked the section in dark mode, and checked grading mode still works. No problems found.

## Rubric statistics

Once you build the bulk grading table, a **Rubric statistics** box appears under it, below the class summary. It is a quick picture of how your whole class did on each criterion, so you can see what they have learned well and what still needs work.

- Each criterion gets its own line, with how many students are graded in it so far and the class average for that criterion — for example, "Content Knowledge (2 of 3 graded) — Average 3.5 of 4 (88%)". The average is out of the highest level points, and the percentage is that average as a share of the highest points.
- Students you have not graded yet in a criterion are not counted. A blank pick never pulls the average down, so you can start grading and trust the numbers even before everyone is done. A criterion with no picks at all says "No grades yet".
- The numbers update right away as you pick, change or clear levels in the table above — no button to press.
- Under the list, one line names your **strongest** criterion so far and the one that **needs most practice**. Use it to plan your next lesson: the needs-most-practice criterion is a good choice for reteaching, a worked example, or extra practice, while the strongest one may only need a quick review. If every graded criterion has the same average, the line says so instead.
- Clearing the bulk grades table hides the statistics box again. In Filipino, the box is headed **Estadistika ng rubric** and the average reads **Karaniwang iskor**.

Tested on 2026-12-21: built the bulk table for three students and the statistics box appeared with every criterion at "No grades yet"; picked levels for two students in one criterion and all three in another, leaving one student blank, and the averages and graded counts were right with the blank student not counted; checked the strongest and needs-most-practice line named the right criteria; cleared a pick and changed another and the numbers updated right away; switched to Filipino and the heading and average label changed too; cleared the bulk table and the box disappeared; and checked dark mode, saving a rubric and the templates gallery still work. No problems found.

## Export grades as CSV

- Build and grade your table in the **Bulk grading** section first (see above), then click **Export grades as CSV**. The button sits with **Build from class list** and **Add student**, and it appears only while a bulk table exists — clear the table and the button disappears again.
- A spreadsheet file downloads to your device. Open it in Excel, or upload it to Google Sheets, and your grades are ready to sort, share with your records, or keep for report cards.
- The first row is the header: **Student**, one column for each criterion in your rubric, then **Total**, **Maximum**, **%** and **Grade**. Under it there is one row for each student, showing the level picked for every criterion with its points, for example "Excellent (4)".
- Totals, percentages and grades match the bulk table, weights included. A student you have only partly graded still exports, with blanks where no level is picked yet and no grade until every criterion is picked. A name with a comma in it still sits safely in one cell.
- The file name comes from your rubric title: a rubric called "Science Project" gives you `science-project-grades.csv`, and a blank title gives you `rubric-grades.csv`. A note on the page confirms the export and how many students were in it.

Tested on 2026-12-16: saved a class list, built the bulk table, graded two students fully and left one partly picked, exported the grades and checked the downloaded file — the header row, each student's levels, totals, percentages and grades matched the table, the partly picked student had blanks and no grade, and a name with a comma stayed in one cell; changed the rubric title and the file name changed with it; cleared the bulk table and the export button disappeared; and checked the section in dark mode. No problems found.

## Import grades from CSV

- In the **Bulk grading** section, click **Import grades from CSV** — it sits with **Build from class list**, **Add student** and **Export grades as CSV**, and it is always there, so you can bring a file back even when no table exists yet. Choose a grades file you exported earlier, or one you saved as CSV from Excel or Google Sheets.
- The file needs a header row first: **Student** first, then one column for each criterion in your rubric, with one row under it for each student. The criterion columns are matched by name, so they still import correctly if your spreadsheet has them in a different order.
- Each cell can hold a level name like "Excellent", a level with its points like "Excellent (4)" — the shape **Export grades as CSV** writes — or just the points number, like "4". So you can grade or fix levels right in your spreadsheet, save it as CSV, and import it back.
- Blank cells stay unpicked, so a partly graded student comes back partly graded, with no grade until every criterion is picked. A cell with a word that matches no level is left blank, and the note on the page tells you how many cells could not be matched.
- The **Total**, **Maximum**, **%** and **Grade** columns in the file are ignored — they are worked out again here from the levels picked, using the level points and weights in your rubric now. Changing a total in the spreadsheet will not change a grade; change the level in that student's row instead.
- Importing replaces the current bulk table. If a table already exists, you will be asked to confirm first, and cancelling leaves your table unchanged. The imported table is saved in this browser, just like a table you built here.

Tested on 2026-12-17: exported a graded bulk table as CSV, cleared the bulk table, imported that same file back and the students, picks, totals, percentages and grades matched what was exported; imported a file with a partly graded student and a name with a comma and both came back correctly; edited one cell to a plain level name and one to just a points number and imported again; put a wrong word in a cell and it was left blank and mentioned in the note; cancelled the replace confirmation and the table was unchanged; and checked the section in dark mode. No problems found.

## How the maximum score works

The maximum score is the points of the highest level times the weights of all the criteria added together. With every weight at 1, that is simply the number of criteria times the highest level points: for example, 4 criteria with a top level worth 4 points gives a maximum score of 16 points. Change any points box or any weight and the total updates right away. See **Weighted criteria** below for how to make one criterion count more or less than the others.

## Add or remove rows and columns

- Click **+ Add criterion** above the rubric to add a new row. Type a name for it and write a description in each box.
- Click **+ Add level** to add a new column. Give it a name and points — a new level starts at 0 points.
- Every row has a **Remove criterion** button under its name, and every column has a **Remove level** button under its points. Removing a row or a column updates the maximum score right away.
- At least one row and one column always stay: when only one is left, its Remove button is greyed out and does nothing.

Tested in the browser on 2026-12-06: adding and removing a row and a column both worked, and the maximum score updated correctly each time. No problems found.

## Reorder criteria

- Every criterion row has a **Drag** handle at the top of its name box, above the criterion name.
- To move a row, drag it by its **Drag** handle and drop it above or below another row. A gold line shows where the row will land before you let go.
- The whole row moves together — its name, comment box, and all its level boxes — so nothing is left behind or mixed up with another criterion.
- If dragging is hard, click the **Drag** handle and press the up or down arrow key to move the row one step at a time.
- The new order is saved with the rubric, so it is still there when you open the page again, and the rubric prints in the new order. The Drag handles themselves do not print.
- Moved a row by mistake? Click **Undo** above the grid to take the move back.

Tested on 2026-12-13: dragged the first criterion down below another row and then back to the top, and its name, comment and boxes moved with it each time; clicked a Drag handle and moved a row down and up again with the arrow keys; undid a move with Undo; saved the rubric with a new row order and opened the page again and the order was kept; and checked dark mode still works. No problems found.

## Column widths

- Every column has **Width -** and **Width +** buttons at the top, including the **Criterion** column on the left.
- Click **+** to make that column wider, or **-** to make it narrower. Click again to change it a little more — a column cannot get too narrow or too wide, so the rubric always stays readable.
- The other columns share the space that is left, so the table always fills the full page width. Give the Criterion column more room, for example, and the level columns each give up a little space.
- Your widths are saved with the rubric, so they are still there when you open it again, and the rubric prints with the widths just as you set them. The Width buttons themselves do not print.
- Changed a width by mistake? Click **Undo** above the grid to take the change back.

Tested on 2026-12-13: made the Criterion column wider and one level column narrower, and the table still filled the full width each time; undid a width change with Undo; saved the rubric, opened the page again, and the widths stayed as set; and checked dark mode still works. No problems found.

## Custom level names

- The **Level names** picker is above the grid, just above the rubric table. Choose a ready-made set from the list, then click **Use these names** and the names go across the level columns from left to right.
- There are five ready-made sets to choose from: **Excellent / Good / Fair / Needs Improvement**, **Advanced / Proficient / Developing / Beginning**, **A / B / C / D**, **Great / Good / Okay / Not Yet**, and **Wow! / Well Done / Keep Trying / Need Help** — the last one is handy for younger students.
- Want your own words instead? Click any level name at the top of its column and type over it. You can mix and match: use a ready-made set first, then change just one or two names to your own words.
- If you have more level columns than names in the set, the extra columns are named **Level 5**, **Level 6**, and so on — click those names to type your own words over them. If you leave a level name blank, it becomes **Level 1**, **Level 2**, and so on, so no column is ever left without a name.
- Changing the names does not change the points for each level.
- Your level names are saved with the rubric, so they are still there when you open it again, and they are kept in **My Rubrics** copies, **Version history**, and sharing links. The rubric prints with the names just as you set them. The Level names picker itself does not print.
- Changed a name by mistake? Click **Undo** above the grid to take the change back.

Tested on 2026-12-14: applied the Advanced set and then the A / B / C / D set, and the names went across the columns each time with the points unchanged; typed my own name over one level; cleared a name and it became Level 2; undid a name change with Undo; saved the rubric, opened the page again, and the names stayed as set; and checked dark mode still works. No problems found.

## Weighted criteria

- Every criterion has a **Weight** box under its name, on the left side of the grid. A new criterion starts at weight **1**.
- Weight **1** is normal: the row counts the same as every other row. Weight **2** counts that row double, and weight **0.5** counts it half. You can use other numbers too — a bigger weight makes that criterion worth more points, and a smaller weight makes it worth fewer.
- For example, with 4 criteria and a top level worth 4 points, the maximum score is 16 points when every weight is 1. Set the first criterion, Content Knowledge, to weight **2** and leave the others at 1, and the maximum score becomes 20 points, because that row is now worth up to 8 points instead of 4. Set a row to weight **0.5** instead and its top box is worth 2 points.
- The student score in grading mode uses the weights too: picking the top box (4 points) in a weight 2 row adds 8 points, and picking a 3-point box in a weight 0.5 row adds 1.5 points. The percentage and grade are worked out from the weighted total.
- If you leave a Weight box blank, it counts as **1**, so the row is never left out by mistake.
- Your weights are saved with the rubric, so they are still there when you open it again, and they are kept in **My Rubrics** copies, **Version history**, and sharing links. The weights print with the rubric, so students and parents can see which criteria count more.
- Changed a weight by mistake? Click **Undo** above the grid to take the change back.

Tested on 2026-12-14: set the first criterion to weight 2 and the maximum score went from 16 to 20 points; set another row to weight 0.5 and the maximum score changed to match; picked boxes in grading mode and the student score, percentage and grade used the weights; cleared a Weight box and it counted as 1; undid a weight change with Undo; saved the rubric, opened the page again, and the weights stayed as set; and checked dark mode still works. No problems found.

## Scoring guide

- Each level column has a small **scoring guide** box at the top, under the level name and points. Click a box and type a short line that says what work at that level looks like.
- Keep each line short, so it fits at the top of its column. For example, under **Excellent** you could write: "Work goes beyond what was asked — complete, correct, and shows extra care or detail." Under **Needs Improvement**, you could write what is missing: "Work does not yet meet what was asked — key parts are missing or incorrect."
- The guide helps you score the same way every time, and it helps students see what they are aiming for before they start.
- Leave a box blank if you do not want a guide for that level. A new level starts with an empty guide box, and removing a level removes its guide too.
- Your guides are saved with the rubric, so they are still there when you open it again, and they are kept in **My Rubrics** copies, **Version history**, and sharing links. The guides print at the top of each column, so students and parents can see them on the printout.
- Changed a guide by mistake? Click **Undo** above the grid to take the change back, or **Redo** to bring it back.

Tested on 2026-12-15: edited a guide line, undid it with Undo and brought it back with Redo; added a level and its guide box was empty, then removed that level; saved the rubric, opened the page again, and the guides stayed as written; checked the guides show in dark mode; and picked boxes in grading mode and the student score worked as before. No problems found.

## Save your rubric

- Click **Save rubric** above the rubric to save it in your browser. You will see a note like "Saved on Dec 6, 2026, 11:58 AM. It will open again next time you visit this page."
- The next time you open the page, your saved rubric loads by itself — the title, subject, class, teacher name, student name, level names and points, criteria, and all the descriptions and comments come back exactly as you saved them.
- The saved rubric stays in this browser only. If you open the page in a different browser or on a different computer, you will see the starting rubric instead.
- If the saved data is damaged, the page just shows the starting rubric.

Tested on 2026-12-06: saved a rubric with a new title, a renamed level, changed points, an added row, and an added column, closed the page, and opened it again — everything came back exactly as saved, and the note showed the saved date and time. Saving again and reopening a second time worked too. No problems found.

## My Rubrics

- Click **Save a copy of this rubric** under My Rubrics to keep a copy of the rubric you are working on. Each copy is listed with its name and the date you saved it.
- Saving a copy with the same name as one already in the list updates that copy instead of adding a second one.
- Click **Open** next to a saved copy to work on it again. It becomes the rubric that opens next time you visit the page.
- Click **Delete** next to a saved copy to remove it. The page asks first, so you cannot delete one by mistake.
- Saved copies stay in this browser only, just like the single saved rubric above. If the saved copies are damaged, the list just shows as empty.

Tested on 2026-12-07: saved two copies with different names, opened each one back and the right rubric came back each time, saved a copy with the same name and it updated instead of adding a second one, and deleted one copy and then the last one — the list updated each time and the "no saved rubrics yet" message came back when the list was empty. No problems found.

## Teacher dashboard

- The **Teacher dashboard** is near the top of the page, above the templates. It is your overview on one page, so you can see everything you have saved at a glance without scrolling through each section.
- The count boxes show: **Saved rubrics** (your saved copies that are not archived), **Archived** (rubrics you have hidden away), **Locked** (finished rubrics you have frozen), **Tags** (how many different tags you use), **Students in class list**, **Students fully graded (bulk)** — for example "1 of 2" when one of two students in the bulk table has every criterion picked — and **Saved versions** from your version history.
- The **Go to** buttons jump straight to **My Rubrics**, the templates, your class list or bulk grading, so you do not have to scroll to find them.
- Under **Recently saved rubrics** you will see your five newest saved rubrics, newest first, each with its saved date, its tags, and an **Archived** or **Locked** label when it has one. Click **Open** next to one to load that rubric and work on it again. If you have not saved any rubrics yet, the dashboard says so and invites you to save a copy in My Rubrics.
- The dashboard updates by itself as you work — save, archive or lock a rubric, add students to your class list, or grade students in the bulk table, and the numbers change right away. There is nothing to press or refresh, and the dashboard does not print.
- Everything counted on the dashboard stays in this browser only, just like your saved rubrics. A different browser or computer has its own dashboard. In Filipino, the dashboard is headed **Dashboard ng guro**.

Tested on 2026-12-21: saved a copy of a rubric and the Saved rubrics count and Recently saved list updated right away, saved a second rubric and it appeared first in the list with its tags, archived the first rubric and the Archived count went up while Saved went down, locked and re-saved the second rubric and the Locked count and label appeared, added two students to the class list and the students count updated, graded one of two students fully in the bulk table and the progress box showed "1 of 2", saved a version and that count updated, clicked the Go to buttons and they jumped to the right sections, opened a rubric from the Recently saved list and the right rubric loaded, and checked the Filipino labels, dark mode and the templates gallery. No problems found.

## Duplicate a rubric

- Next to every saved copy under **My Rubrics** there are buttons including **Open**, **Duplicate**, **Archive**, and **Delete**. Click **Duplicate** to make a copy of that saved rubric.
- The copy appears right below the original in the list, named "<name> (copy)". If you duplicate the same rubric again, the next copy is named "(copy 2)", then "(copy 3)", so nothing is ever overwritten.
- The copy's title changes to the copy name, and its saved date is refreshed. Opening the copy loads it just like any other saved rubric.
- The original is not changed. Duplicating never touches the original rubric — you can change or delete the copy and the original stays exactly as it was.

Tested on 2026-12-11: saved a copy of the starting rubric, clicked Duplicate and "Assessment Rubric (copy)" appeared right below it, clicked Duplicate on the original again and "Assessment Rubric (copy 2)" appeared, opened the copy and the title and grid came back right, deleted a copy and the original was still there, and the original's saved title and criteria were untouched. No problems found.

## Search my rubrics

- When you have at least one saved copy, a **Search my rubrics** box appears at the top of the **My Rubrics** section. If you have no saved copies yet, the box stays hidden.
- Type in the box and the list filters by name as you type, so only the rubrics whose name contains what you typed stay on show.
- Capital letters do not matter, extra spaces at the start or end of what you type are ignored, and you only need part of the name — typing "essay" finds "Essay Writing Rubric" and "Final Essay Rubric" alike. A rubric with no name is listed as "Untitled rubric", so searching for "untitled" finds it.
- A note under the box tells you how many rubrics match your search.
- If no saved rubric has what you typed in its name, the page says so and suggests trying a shorter word or clicking **Clear search**. The "no saved rubrics yet" message stays hidden, because your rubrics are still there — they just do not match.
- A **Clear search** button appears while you are searching. Click it to clear the box and bring the full list back.
- Searching never deletes anything. It only hides the rubrics that do not match, and **Open**, **Duplicate**, and **Delete** on a rubric you found by searching still act on that exact rubric.

Tested on 2026-12-17: saved three rubrics with different names, searched for part of one name and only the matching rubrics stayed, tried capital letters and extra spaces, searched for a word no rubric has and saw the no-match message, clicked Clear search and the full list came back, opened a rubric from a filtered list and the right rubric loaded, and checked the section in dark mode. No problems found.

## Rubric tags

- Each saved rubric under **My Rubrics** has its own tags box, under its name. Type your tags in the box with commas between them — for example, "English, Year 5" — then click **Save tags** next to the box.
- Your tags show as small labels on the rubric, so you can see at a glance which group it belongs to. Extra spaces are tidied up for you, and repeating the same tag does not add it twice.
- When any saved rubric has tags, **Filter by tag** buttons appear above the list, one button for each tag. Click a tag to see only the rubrics with that tag, and click **All tags** to bring the full list back. If no rubric has tags yet, the buttons stay hidden.
- Tags work together with the **Search my rubrics** box: you can pick a tag and type in the search box at the same time, and only rubrics that match both stay on show. The search box also matches tag names, so typing "english" finds rubrics tagged English even if the word is not in their name. The note under the box tells you how many rubrics match, and if nothing matches, the page suggests choosing **All tags** or clicking **Clear search**.
- **Duplicate** keeps the tags: the copy of a tagged rubric has the same tags as the original. Saving over a rubric with the same name also keeps its tags.
- To remove tags, clear the tags box and click **Save tags** again.
- Filtering never deletes a rubric. It only hides the rubrics that do not match — click **All tags** and clear the search, and everything is still there.

Tested on 2026-12-17: saved three rubrics, gave two of them the English tag and one a different tag and the labels showed on each rubric, clicked the English filter button and only those two stayed, clicked All tags and the full list came back, used the search box together with a tag filter, duplicated a tagged rubric and the copy kept the tags, removed all tags from one rubric, and checked the section in dark mode. No problems found.

## Archiving old rubrics

- Every saved copy under **My Rubrics** has an **Archive** button next to it, alongside **Open**, **Duplicate**, and **Delete**. Click **Archive** when you are finished with a rubric for now but want to keep it.
- Archiving hides the rubric from the **My Rubrics** list without deleting it. Archiving never deletes anything — the rubric stays saved in this browser, just out of sight, so your list only shows the rubrics you are using.
- Archived rubrics are also hidden from search and from tag filtering, so searching for an archived rubric will not find it while it is hidden.
- To see them again, tick **Show archived rubrics** above the list (the number in brackets tells you how many are archived). Archived rubrics then appear in the list with an **Archived** label. Untick the box and they hide again.
- Click **Unarchive** next to an archived rubric to bring it back into your list for good. It then shows, searches, and filters like any other saved rubric.
- If every saved rubric is archived, the list tells you so and points you to the **Show archived rubrics** tick box. Archiving a rubric also unticks it from batch printing, a **Duplicate** of an archived rubric starts unarchived, and saving a copy again under the same title brings it back unarchived.

Tested on 2026-12-19: saved two copies in My Rubrics, archived one and it disappeared from the list while the other stayed, ticked Show archived rubrics and it came back with an Archived label and an Unarchive button, unticked and it hid again, searched for the archived rubric while it was hidden and it was not found, opened the page again and the archived rubric was still hidden, then unarchived it and it stayed in the list. No problems found.

## Templates gallery

- The gallery is under **Start from a template**, below the rubric. It shows one card for each ready-made template.
- Each card shows the template's name, how many criteria it has, and its maximum points — for example, "5 criteria · 20 points maximum".
- The seven templates are Project work, Presentation, Essay / writing, Group work, Lab / practical work, Reading comprehension, and Math problem solving. All seven have 5 criteria and 4 levels, so each one has a maximum score of 20 points.
- To use a template, click **Use this template** on its card. The page asks first, because using a template replaces the rubric on the page. If you cancel, your rubric stays exactly as it is.
- When you use a template, the whole grid fills with that template: its title, levels, criteria, and the description for every level. The maximum score updates to match the new rubric.
- After loading a template, change anything you like — the words are a starting point, not fixed. Click **Save rubric** to keep the template, or **Save a copy of this rubric** to keep it in My Rubrics.
- If the templates file is missing, the Templates section hides itself and the rest of the page still works.

Tested on 2026-12-07: loaded the Project work template and the grid filled with all 5 criteria and all 20 descriptions, the title changed to Project Work Rubric, and the maximum score updated to 20 points. Cancelling the confirm left the rubric exactly as it was. Loading the template a second time did not duplicate anything, and with templates.js missing the Templates section hid itself while the rest of the page still worked. No problems found.

Tested on 2026-12-08: loaded the Presentation template and the grid filled with all 5 criteria and all 20 descriptions, the title changed to Presentation Rubric, and the maximum score updated to 20 points. Cancelling the confirm left the rubric exactly as it was. The Project work template still loads with Rica's text. No problems found.

Tested on 2026-12-08: loaded the Essay / writing template and the grid filled with all 5 criteria and all 20 descriptions, the title changed to Essay Writing Rubric, and the maximum score updated to 20 points. Cancelling the confirm left the rubric exactly as it was. The Project work and Presentation templates still load with Rica's text. No problems found.

Tested on 2026-12-08: loaded the Group work template and the grid filled with all 5 criteria and all 20 descriptions, the title changed to Group Work Rubric, and the maximum score updated to 20 points. Cancelling the confirm left the rubric exactly as it was. The Project work, Presentation and Essay / writing templates still load with Rica's text. No problems found.

Tested on 2026-12-09: loaded the Lab / practical work template and the grid filled with all 5 criteria and all 20 descriptions, the title changed to Lab Practical Work Rubric, and the maximum score updated to 20 points. Cancelling the confirm left the rubric exactly as it was. The Project work, Presentation, Essay / writing and Group work templates still load with Rica's text. No problems found.

Tested on 2026-12-11: all 7 cards show in the gallery, each with 5 criteria and 20 points maximum. Loaded Reading comprehension and Math problem solving and the grid filled with all 5 criteria and all 20 descriptions each, the titles changed to Reading Comprehension Rubric and Math Problem Solving Rubric, and the maximum score updated to 20 points. Cancelling a load left the rubric exactly as it was, and the Project work template still loads with Rica's text. No problems found.

## Grading mode

- Click **Grading mode** above the rubric to turn grading on. The button changes to **Exit grading mode**, and a **Clear picks** button appears.
- Click one box in each row to choose the level for this student. Only one box stays picked in each row — the picked box turns gold. Click the picked box again to clear that row.
- Click **Clear picks** to clear every row at once.
- While grading mode is on, the boxes cannot be edited — click to pick instead of typing. Click **Exit grading mode** to go back to editing; your picks are cleared.
- Adding or removing a row or column, or loading a template or a saved rubric, also clears your picks.
- Your picks are not saved with the rubric yet, and they do not change the maximum score. The total from your picks appears as a Student score line below the grid — see **Student score** below.
- Picked boxes keep their gold highlight on the printout, so you can print the graded rubric.

Tested on 2026-12-09: turned grading mode on and picked one box in each row — only one box stayed picked per row, and clicking the picked box again cleared that row. Clear picks cleared every row. Exiting grading mode cleared the picks and the boxes were editable again. Adding a row, adding a column, and loading the Lab / practical work template each cleared the picks. No problems found.

## Student score

- While grading mode is on, a gold **Student score** line appears below the **Maximum score** line, under the grid. It shows the total for this student, for example "10 of 16 points (63%)".
- The total is the points of the picked box in each row added together. Picking Excellent (4 points) in one row and Good (3 points) in another gives 7 points so far. Rows with no picked box add nothing.
- The percentage is the total compared with the maximum score. For example, 10 points out of a maximum of 16 is 63%.
- The total updates right away: every time you pick a box, move a pick to another box in the same row, or clear a row. Clicking **Clear picks** resets it to 0. Changing the points of a level updates it too, and adding or removing a row or column clears your picks, so the total starts again.
- The Student score line is hidden when grading mode is off. It shows on the printout with the picked boxes, so you can print the graded rubric.
- Your picks — and the score total — are not saved with the rubric yet. Saving the rubric saves the rubric itself, not the picks.

Tested on 2026-12-09: turned grading mode on and picked one box in each row — Excellent, Good, Fair and Needs Improvement added up to 10 of 16 points (63%). Moving a pick updated the total, clicking the picked box again cleared that row and dropped the total, and Clear picks reset it to 0. Exiting grading mode hid the score line. Changing a level's points updated the total and the maximum score. Adding or removing a row or column, and loading the Lab / practical work template, each cleared the picks and reset the score to 0. With every level worth 0 points the score showed 0 of 0 points (0%). Saving the rubric saved no picks. No problems found.

## Grade

- While grading mode is on, a **Grade** line appears below the **Student score** line, under the grid. It shows a letter, a plain word, and Pass or Fail — for example "A · Excellent · Pass".
- The grade comes from the percentage of the maximum score. The cut-offs are:
  - 90% and up — A · Excellent · Pass
  - 80–89% — B · Good · Pass
  - 70–79% — C · Satisfactory · Pass
  - 60–69% — D · Needs improvement · Pass
  - 50–59% — F · Just passing · Pass
  - Below 50% — F · Not yet passing · Fail
- A student passes at 50% and up. Below 50% the grade is Fail.
- 50–59% says "Just passing" rather than "Not yet passing", because the student has passed at 50% — the word now matches the Pass result.
- With no boxes picked yet, the Grade line asks you to pick a box in each row. It updates right away every time you pick a box, move a pick to another box, or clear a row, and **Clear picks** brings the prompt back.
- The Grade line is hidden when grading mode is off. It shows on the printout with the score and the picked boxes, so you can print the graded rubric.
- The grade is worked out from your picks, so it is not saved with the rubric yet — just like the picks and the score total.

Tested on 2026-12-10: turned grading mode on and picked the best box in every row — 16 of 16 points (100%) showed "A · Excellent · Pass". Picking the lowest box in every row gave 4 of 16 points (25%) and "F · Not yet passing · Fail". Picking 4+3+2+1 gave 10 of 16 points (63%) and "D · Needs improvement · Pass", and 3+2+2+1 gave 8 of 16 points (50%) and "F · Just passing · Pass". Moving a pick updated the grade, clearing all picks brought back the "Pick a box in each row to see the grade." prompt, and exiting grading mode hid the Grade line. No problems found.

## Student self-check

- Click **Student self-check** above the grid, next to **Grading mode**, and let the student check their own work. The button changes to **Exit student self-check**, and a **Clear my picks** button appears.
- The student clicks one box in each row, picking the level that matches their work best. The picked box turns teal. Clicking the teal box again clears that row, and **Clear my picks** starts over.
- A **My self-check** total appears below the grid as they pick — for example, "10 of 16 points (63%)". If the student's name is typed above, it shows next to the total. Weighted criteria count too, just like in grading mode. A short, encouraging message under the total changes with the score.
- Under the total are two reflection boxes: **One thing I did well** and **One thing I will improve next time**. The student writes a short line in each one, in their own words.
- The reflection is saved with the rubric. It comes back when the rubric opens again, and it is kept in **My Rubrics** copies, **Version history**, and sharing links. **Undo** and **Redo** take a reflection change back and forth.
- The teal boxes, the total, and the reflection print with the rubric while self-check is on, so the student can keep a copy of their self-check.
- Self-check and grading mode cannot be on at the same time: turning one on clears the other mode's picks. Adding or removing a row or column also clears the picks, but the reflection writing stays.

Tested on 2026-12-15: turned self-check on and picked one box in each row — the boxes turned teal and the total added up to 10 of 16 points (63%) with an encouraging message; moved a pick, cleared a row, and used Clear my picks to start over; typed in both reflection boxes, saved the rubric, and opened it again and the reflection stayed; checked the teal boxes and reflection in dark mode; switched to grading mode and back; and checked grading mode still picks boxes and scores 10 of 16 points (63%) as before. No problems found.

## Peer review

- Click **Peer review** above the grid, next to **Student self-check**, and let two students review each other's work. The button changes to **Exit peer review**, and a **Clear peer picks** button appears.
- The reviewer writes their name in the **Reviewed by** box below the grid, then clicks one box in each row, picking the level that matches their partner's work best. The picked box turns purple. Clicking the purple box again clears that row, and **Clear peer picks** starts over.
- A **Peer review** total appears below the grid as they pick — for example, "Peer review: Maria Santos by Juan Cruz" with "10 of 16 points (63%)". Weighted criteria count too, just like in grading mode. A short, encouraging message under the total changes with the score.
- Under the total are two comment boxes: **One thing my partner did well** and **One kind suggestion for my partner**. Remind students to be kind, honest and specific — name exactly what was strong, and suggest one small, clear next step.
- The reviewer name and comments are saved with the rubric. They come back when the rubric opens again, and they are kept in **My Rubrics** copies, **Version history**, and sharing links. **Undo** and **Redo** take a reviewer name or comment change back and forth.
- The purple boxes, the total, the reviewer name and the comments print with the rubric while peer review is on, so each student can keep the feedback they received.
- Peer review, grading mode and student self-check cannot be on at the same time: turning one on clears the other mode's picks. Adding or removing a row or column also clears the picks, but the reviewer name and comments stay.

Tested on 2026-12-15: turned peer review on, typed a reviewer name and picked one box in each row — the boxes turned purple and the total added up to 10 of 16 points (63%) with the student and reviewer names and an encouraging message; moved a pick, cleared a row, and used Clear peer picks to start over; typed in both comment boxes, saved the rubric, and opened it again and the reviewer name and comments stayed; checked the purple boxes and comments in dark mode; switched to grading mode and student self-check and back; and checked both of those modes still pick boxes and score as before. No problems found.

## Comment box

- Under each criterion name there is a comment box — a short note about this student on that criterion, for example "Great progress on explaining ideas — keep practising the examples."
- The comment prints with the rubric, so it shows on the printed copy and in the PDF.
- The comment is saved with the rubric. It comes back when you open the page again, and it is kept in a saved copy in My Rubrics.
- Loading a template clears the comments, so you start fresh for the next student.
- In grading mode the comment boxes still work — click one to type a note, and it will not pick a box. Adding a row adds an empty comment box, and removing a row removes its comment too.

Tested on 2026-12-10: typed a short comment under a criterion, turned grading mode on and the box stayed editable and clicking it picked no box, picked one box in each row and the total still added up to 10 of 16 points (63%), saved the rubric and opened the page again and the comment came back, saved a copy in My Rubrics and the comment was kept, and loaded the Lab / practical work template and the comments cleared. No problems found.

## Teacher notes

- The **Teacher notes** box is under the grid, below the peer review area, and it is always there — you do not have to turn anything on to use it.
- Use it for one general note about the whole rubric or the student, for example "Good progress this term — keep practising the examples, and check the spelling of key words next time." Line breaks are kept, so you can write more than one line.
- The note is saved with the rubric. Click **Save rubric** and it comes back when you open the page again; it is also kept in a saved copy in **My Rubrics**, in **Version history**, and in a sharing link — so do not put private student details in a note you share.
- The note prints with the rubric, so it shows in **Preview before print** (read-only there, like the rest of the preview), on the printed copy and in the PDF, and under "Teacher notes:" when you print with **Print selected**.
- This is different from the small comment box under each criterion name: that one is for a short note about that one criterion, while **Teacher notes** is for the whole rubric or the student overall. You can use both.
- Loading a template clears the teacher notes, so you start fresh. Typing in the box works with **Undo** and **Redo**, and older saved rubrics without teacher notes simply open with the box blank.

Tested on 2026-12-18: typed a two-line note in Teacher notes, clicked Save rubric, opened the page again and the note was still there, saved a copy in My Rubrics, changed the note, opened the copy and its note came back, checked the note in Preview before print (read-only there) and in Print selected under "Teacher notes:" with the line break kept, copied a sharing link and opened it and the note was there, tried Undo and Redo after typing, loaded a template and the note cleared, and opened an older saved rubric without teacher notes and the box was blank. No problems found.

## Locking a rubric

- Click **Lock rubric** at the top of the page, next to **Save rubric**, when your rubric is finished and you do not want it changed by accident. A gold "This rubric is locked" banner shows while it is locked, and the button becomes **Unlock rubric**.
- Locking freezes the rubric itself: the title, subject, class and teacher boxes, the level names, points and scoring guides, the criterion names and weights, and every box in the grid cannot be typed in. **Add criterion**, **Add level**, the level-names picker, the **Remove** buttons, the column **Width** buttons and the **Drag** handles are greyed out too.
- A locked rubric can still be used to grade. You can still type the student's name, write in the comment box under each criterion and in **Teacher notes**, use student self-check and peer review writing, and pick boxes in grading, self-check and peer review. **Print**, **Export as PDF**, **Preview before print**, **Save rubric** and **Copy sharing link** still work, and leaving the preview does not unlock the rubric.
- Click **Unlock rubric** to make the rubric editable again. Locking and unlocking work with **Undo** and **Redo**.
- The lock is saved with the rubric. Click **Save rubric** and it is still locked when you open the page again; it is also kept in a saved copy in **My Rubrics** (where it shows a "Locked" label in the list), in **Version history**, and in a sharing link. Loading a template gives you an unlocked rubric, and older saved rubrics without a lock simply open unlocked.

Tested on 2026-12-19: locked the rubric and checked the title, a level name, points and a grid box could not be changed and Add criterion, Add level and Remove were greyed out, graded a student with picks while locked, typed a student name, a comment and a teacher note, clicked Save rubric, opened the page again and it was still locked, checked Preview before print and Print still work while locked and leaving the preview kept the lock, then clicked Unlock rubric and checked editing worked again. No problems found.

## Preview before print

- Click **Preview before print** at the top of the page, next to **Print**, to see how your rubric will look on paper before you print it.
- In the preview, the editing parts are hidden — the templates, **My Rubrics**, the tool sections and buttons, and the remove, drag and column-width controls — so you see only the clean rubric, with its title, the student's name if you typed one, and the grid.
- Editing is paused in the preview: every box is read-only, so nothing can be changed by accident while you are checking it. The preview is white even in dark mode, just like the printed page.
- A **Print preview** bar at the top of the preview reminds you that editing is paused. Click **Print this** in that bar to open the print window and print the rubric. The bar itself never prints.
- Click **Back to editing** in the bar — or press the **Escape** key — to return to the editor, where everything can be typed in again.

Tested on 2026-12-18: typed a rubric title and a student name, clicked Preview before print and checked the editing sections were hidden and the boxes could not be typed in, checked the preview in dark mode and it stayed white, clicked Back to editing and checked typing worked again, opened the preview again and pressed Escape to leave it, and clicked Print this and checked the print window opened. No problems found.

## Print multiple rubrics

- Every saved rubric under **My Rubrics** has a **Print** tick box next to its name. Tick **Print** on each rubric you want to print. The buttons above the list only appear when you have at least one saved rubric.
- Click **Select all** above the list to tick every saved rubric at once, or **Clear selection** to untick them all and start again.
- The **Print selected** button shows how many rubrics you have ticked — for example, "Print selected (2)". It stays greyed out until you tick at least one rubric, so you cannot print an empty selection by mistake.
- Click **Print selected** and all the ticked rubrics print in one print job, each rubric on its own page, with its title, its subject, class, teacher and student line if you typed them, the full grid, and its maximum score. You do not have to open and print them one by one.
- Searching or filtering by tag does not untick a rubric. If a ticked rubric is hidden by your search or tag filter, it is still selected and still prints — the number on **Print selected** tells you how many will print.
- When the print window closes, the page goes back to normal, with the editor just as you left it.

Tested on 2026-12-18: saved two rubrics with different titles, checked Print selected was greyed out with nothing ticked, ticked Print on both rubrics and the button showed "Print selected (2)", clicked Print selected and checked each rubric was ready on its own page with its title and grid and the normal editor was hidden for the print job, closed the print window and checked the normal page was back, tried Select all and Clear selection, searched so one ticked rubric was hidden and checked it stayed selected, and checked the section in dark mode. No problems found.

## Export as PDF

1. Click the **Export as PDF** button at the top of the page, next to **Print**.
2. In the print window that opens, choose **Save as PDF**, then save the file where you want to keep it.
3. The page is set to landscape (wide) so the whole grid fits nicely. The buttons and hints do not appear in the PDF — only your rubric does, with its title and the student's name if you typed one.
4. The file name is made for you from the rubric title. If you typed a student's name, that is added too — for example, "Essay Rubric - Maria Santos". If the title box is empty, the file is named "Rubric", and any characters that cannot go in a file name are removed.
5. It works in grading mode too: turn grading mode on, pick one box in each row, and export to save a graded copy with the student's name, score and grade. Change the name and picks for the next student and export again, so you get one clear PDF for each student.
6. Just want it on paper? Click the plain **Print** button instead and pick your printer.

Tested on 2026-12-11: clicked Export as PDF with a student name typed and the print window was called with the file name "Essay Rubric - Maria Santos", clicked it again with no student name and the file name was just the rubric title, checked a blank title falls back to "Rubric" and characters that cannot go in a file name are removed, checked the page title goes back to normal after exporting, checked the print layout is landscape and the buttons and hints are hidden when printing, turned grading mode on and picked one box in each row and the student name, score and grade showed ready to export, and clicked the plain Print button and it still opens the print window without changing the file name. No problems found.

## Sharing link

- Click **Copy sharing link** at the top of the page, next to **Save rubric**. The link is copied for you, and it also appears in a box under the buttons so you can copy it by hand if you need to.
- Send the link to another teacher — by email, chat, or however you like. When they open it, your rubric appears on the page, ready to use, with its title, subject, class, teacher name, criteria, comments and descriptions.
- The rubric travels inside the link itself. Nothing is uploaded anywhere, and there is no account to sign in to — the link is the rubric.
- **Please be careful:** anyone with the link can see everything in the rubric, including the student name and comments if you typed them. Do not put private student details in a rubric you share.
- If you change the rubric after copying a link, the old link still shows the old rubric. Click **Copy sharing link** again to get a new link with your changes.
- The other teacher can click **Save a copy of this rubric** under **My Rubrics** to keep their own copy and change it as they like. Opening a sharing link does not change anything they have already saved until they choose to save.

Tested on 2026-12-12: made a small rubric, clicked Copy sharing link and the link was copied and shown in the box, opened the link in a new page and the same rubric appeared with its title, student name, criteria and comments, changed the title and copied a new link and the new link showed the change while the old link still showed the old rubric, saved a copy of the shared rubric in My Rubrics, and checked Save rubric and Export as PDF still work. No problems found.

## Parent view

- Click **Copy parent view link** at the top of the page, next to **Copy sharing link**. The link is copied for you, and it also appears in a box under the buttons so you can copy it by hand if you need to. Send the link to a student's parents — by email, chat, or however you like.
- When parents open the link, they see a clean, read-only copy of the rubric: a **Parent view** banner at the top, the rubric title, subject, class, teacher and student name, the grid, comments, teacher notes and the maximum score.
- Parents cannot change anything — every box is read-only and the editing buttons are off. They can click **Print this** in the banner to print a copy.
- Your class list and bulk grades are not included, and the templates, **My Rubrics** and version history sections are hidden too, so parents never see other students or your other rubrics.
- **Please be careful:** anyone with the link can see everything in that rubric, including the student name, comments and teacher notes. Only send a parent view link to that student's parents.
- This is different from the sharing link above: a sharing link opens an editable copy for another teacher, while a parent view link is read-only. If you change the rubric after copying a parent view link, click **Copy parent view link** again to get a new link with your changes.

Tested on 2026-12-21: typed a student name and a teacher note, clicked Copy parent view link and opened the link — the rubric showed read-only with the Parent view banner, the student name and teacher note were there, no box could be typed in, the templates, My Rubrics, version history, class list and bulk grading sections were gone, and Print this was there and worked. Also checked the normal sharing link still opens an editable copy, a broken parent link opens the page normally, and the banner and Print this button follow the Language picker in Filipino. No problems found.

## Dark mode

- Click **Dark mode** at the top of the page, next to **Copy sharing link**. The whole page turns dark — the rubric grid, the templates, My Rubrics and all the boxes — which can be easier on your eyes when you are working at night.
- Click **Light mode** (the same button, with its new name) to go back to the light page.
- The page remembers your choice in this browser. If you switch to dark mode, close the page and open it again, it is still dark; switch back to light and it stays light. The very first time, before you have chosen, the page follows your device's dark or light setting.
- Your choice is remembered in this browser only, like your saved rubrics. A different browser or computer starts with that device's setting.
- Printing always uses the light page, even in dark mode. **Print** and **Export as PDF** give you a clear light copy, so you do not need to switch back before printing.

Tested on 2026-12-12: clicked Dark mode and the whole page turned dark with the grid, templates, My Rubrics and all the boxes still easy to read, opened the page again and it stayed dark, clicked Light mode and opened the page again and it stayed light, checked the first visit follows the device setting, and in dark mode checked Copy sharing link, Save rubric and Export as PDF still work and the print layout uses the light page. No problems found.

## Version history

- The **Version history** list is under **My Rubrics**, near the top of the page.
- Every time you click **Save rubric** at the top of the page, a version of the rubric is kept in this list, newest first, with its title and the date and time you saved it. The list keeps up to 20 versions — when you save a 21st, the oldest version drops off.
- Versions stay in this browser only, like your saved rubrics. A different browser or computer has its own list.
- Click **Restore** next to a version to bring it back onto the page. The page asks first, because restoring replaces the rubric on the page. Restoring does not add a new version to the list.
- Saving a copy in **My Rubrics**, or opening a rubric from My Rubrics, does not add a version either — only **Save rubric** does.
- Click **Delete** next to a version to remove just that one, or **Clear history** at the top of the section to remove them all. The page asks first either way.

Tested on 2026-12-12: changed the rubric title and clicked Save rubric, changed it again and saved again, and both versions were listed newest first with their titles and saved times; clicked Restore on the older version and the page went back to it, with no new version added; deleted one version, then used Clear history and the list was empty with the "No saved versions yet" message back; and checked Dark mode and Copy sharing link still work. No problems found.

## Undo and redo

- The **Undo** and **Redo** buttons are above the grid, next to **Grading mode**.
- Click **Undo** to take back your last change, and **Redo** to bring that change back. The page remembers up to 50 steps, so you can click Undo more than once to go further back.
- Undo and redo work for typing in the title, subject, class, teacher and student name boxes, criterion names, comment boxes, level names and points, and the boxes in the grid. They also work for adding or removing rows and columns, for moving a criterion row to a new place in the order, for changing a column width, for changing the level names, for changing a criterion weight, for changing a scoring guide, for changing a student self-check reflection, and for changing a peer review reviewer name or comment, for choosing a student from the class list, for typing teacher notes, and for locking or unlocking the rubric.
- Loading a template, opening a rubric from **My Rubrics**, or restoring a version from **Version history** can also be undone, if you opened the wrong one by mistake.
- The buttons are greyed out when there is nothing to undo or redo.
- If you undo a change and then make a new change, **Redo** is cleared — the change you undid cannot be brought back after that, so check before you start typing again.
- You can also use the keyboard: **Ctrl+Z** to undo, and **Ctrl+Y** (or **Ctrl+Shift+Z**) to redo.

Tested on 2026-12-13: changed the rubric title and clicked Undo to take it back, then Redo to bring it back; typed in a grid box and undid it; added a criterion row, undid it, then redid it; removed a row and undid to bring it back; and checked Save rubric, Version history and dark mode still work. No problems found.

## Using the keyboard and screen readers

You do not need a mouse to use the rubric builder.

- Press **Tab** on a fresh page and a **Skip to rubric editor** link appears at the top. Choose it to jump straight to the editor, past the buttons above it.
- **Tab** moves forward through the buttons and boxes, and **Shift+Tab** moves back. A strong gold outline always shows the button or box you are on, so you never lose your place.
- In **Grading mode**, **Student self-check** and **Peer review**, move to a box with Tab and press **Enter** or **Space** to pick it — just like clicking it. Press Enter or Space on the picked box again to clear that row.
- Those three mode buttons also tell a screen reader whether the mode is on or off.
- Every box in the grid is labelled with its criterion and level for screen readers — for example, "Content Knowledge, Excellent description". The level names, points, scoring guides, criterion names, weights, comment boxes, and the **Drag** and **Remove criterion** buttons are labelled too. If you rename a criterion or a level, the labels follow your new words, and new rows and columns get their labels straight away.
- Score and grade totals are announced politely to screen readers as they change, so you can hear your total without hunting for it.
- If your device is set to reduce motion, the page respects that setting.

Tested on 2026-12-19: pressed Tab from the top of the page and the Skip to rubric editor link appeared and jumped to the editor; moved through buttons and boxes with the keyboard and the gold outline stayed visible; picked boxes with Enter and with Space in Grading mode, Student self-check and Peer review, and cleared a row the same way; renamed a criterion and a level and the box labels followed the new names; and checked the score total is announced and the templates gallery still shows 7 cards. No problems found.

## Using Rubric Builder on your phone

Rubric Builder works on a phone or any small screen — nothing is hidden, it just arranges itself to fit.

- The buttons at the top and above the grid wrap into rows and are bigger, so they are easy to tap with a finger.
- The title, subject, class, teacher and student name boxes stack in one column, and the search, tags, class list, level names and template boxes go full width instead of squeezing. On very small screens the template cards also stack in one column.
- The rubric grid scrolls sideways: swipe to see the rest of the columns, which stay wide enough to read. The criterion column stays in place while you scroll, so you always know which row you are on.
- Typing boxes use bigger text on small screens, so your phone does not zoom in by itself when you tap a box.
- Turning your phone sideways gives you more room, which helps when you are grading or reading the whole grid.
- **Grading mode**, **Student self-check** and **Peer review** still work the same way — tap a box to pick it, and tap the picked box again to clear that row. The **My Rubrics** list and the bulk grading table are still usable too.
- Printing still fits the page as before: the sideways scroll and the staying-in-place criterion column are only for the screen, and they are turned off when you print or save as PDF.

Tested on 2026-12-20 with a narrow window: the top buttons wrapped into rows with bigger tap areas, the boxes stacked in one column, the grid scrolled sideways with the criterion column staying in place, Grading mode picked and cleared a box, the template cards, My Rubrics list and bulk grading table were still usable, a wider (sideways) window still looked right, and printing still fits the page. No problems found.

## Using Rubric Builder offline

Rubric Builder keeps working when the internet drops — handy in a classroom with weak Wi-Fi.

- Visit the page once while you are online first. That first visit saves a copy of Rubric Builder and its templates on your device.
- After that, you can open it again without internet and keep working as usual: build and edit rubrics, grade students, and save your work.
- Your saved rubrics, class list and grades stay in this browser, so they are there offline too — nothing you saved is lost when the connection drops.
- The small pill at the top of the page shows whether you are online or offline. It changes by itself when your connection drops or comes back, so you always know where you stand.
- When you open the page while online, you always get the newest version, and the saved offline copy is refreshed — so working offline never keeps you on an old version.
- The pill and the offline hint do not print, so your printouts and PDFs stay clean.

Tested on 2026-12-20: opened the page while online so the offline copy was saved, then went offline and reloaded — the page still opened, the pill said I was offline, and I could edit, grade and save a rubric; turned the internet back on and the pill changed back to online. No problems found.

## Using Rubric Builder in Filipino

Mas gusto mo bang Filipino? At the top of the page, next to the other buttons, there is a **Language** list. Choose **Filipino** and the page changes right away: the main buttons (Print, Export as PDF, Save rubric and the rest), the section headings such as **Mga Rubric Ko** (My Rubrics), the field labels such as **Pamagat ng rubric** (Rubric title), **Asignatura** (Subject) and **Pangalan ng mag-aaral** (Student name), and the score labels all become Filipino. Buttons that change as you work change too — for example **Mode ng pagmamarka** (Grading mode) becomes **Lumabas sa mode ng pagmamarka** while grading is on, and the score line reads **Iskor ng mag-aaral** (Student score).

- Only the page itself is translated. Your rubric words — the title, criteria, level names, descriptions, comments and teacher notes — stay exactly as you typed them, in whatever language you wrote them.
- The page remembers your language in this browser, so it opens in Filipino next time you visit on the same device. Choose **English** in the Language list at any time to go back; nothing in your rubric changes either way.
- Saved rubrics, your class list and your grades are not affected by the language choice.

Tested on 2026-12-20: switched the Language list to Filipino and checked the top buttons, Mga Rubric Ko and its row buttons, the field labels and the score labels; turned on Grading mode and checked its button and the Iskor ng mag-aaral label; switched back to English and everything returned; reloaded the page and it remembered the last language chosen. Rubric words I had typed stayed exactly as typed in both languages. No problems found.

## Help and about

At the bottom of the page there is a **Help and about** box. It is there whenever you need a reminder, and it never prints with your rubric.

- **Quick start** walks you through the five steps, from starting with a template to printing or sharing your finished rubric.
- **What you can do** is a short reminder of everything Rubric Builder can help with: templates, search, tags, archiving, locking and version history; weighted criteria, custom level names, scoring guides and comments; student self-check, peer review, class list, bulk grading and class statistics; and dark mode, Filipino, keyboard and screen reader support, and offline use after your first visit.
- **Your work stays with you** explains the privacy side in plain words: there is no sign-up and no account, your saved rubrics, class list and grades stay in this browser only, and sharing and parent view links carry the rubric in the link itself — so only send them to people who should see that rubric. Your class list and bulk grades are never put into a link.
- The Help and about headings follow the **Language** list, so they read **Tulong at tungkol dito** in Filipino. The box stays hidden in parent view, so parents see only the clean read-only rubric.

Tested on 2026-12-22: opened the page fresh and read the Help and about box at the bottom of the page; checked the Quick start steps, the What you can do list and the Your work stays with you notes against the page; switched to Filipino and the headings changed, then switched back to English; and checked the box does not print and stays hidden in parent view. No problems found.
