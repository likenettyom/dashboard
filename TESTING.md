# Testing

## Automated checks

From the project folder, run the existing test suite and the simulated startup check with Node.js 20 or later. The web app itself has no Node.js dependency.

```text
node --test tests/*.test.cjs
node tests/smoke.cjs
```

The suite exercises grade calculations, catalogue data, gradebook state, navigation, package paths and offline caching. Record results against the exact build tested. Use the checks below for browser behavior, source-dependent coverage and the team submission.

## Manual checks for the team

Repeat applicable rows with the extracted `index.html` and the GitHub Pages build. Record the tester, date, device/browser and actual result. Link any related issue or PR.

| Check | Expected result | Team result |
| --- | --- | --- |
| Programme and level | Switch across all five faculties and between Years 1–4, M1 and M2. Law offers P1/P2. Finance M1/M2 shows the PDF heading discrepancy. | Pending |
| Semester, blocks and electives | Move between semesters. Only the current semester's blocks appear. Keep the other subjects visible when entering one grade. In an IMA master elective group, check the available choices and their effect on ECTS. Check the 15-ECTS internship. | Pending |
| Grade and weight inputs | Blank stays pending. 0, 12.5 and 20 are accepted. 12.58, negative grades and grades above 20 are rejected. The +/− controls advance by 0.5. Manual weights include 5% and 100%. Source coefficients retain their precision. | Pending |
| Weighted GPA | Enter 14/20 at 2 ECTS and 18/20 at 6 ECTS. The result is 17/20. Check the block, semester and year totals, then clear a grade and confirm incomplete entries are excluded from completed-subject averages. | Pending |
| Exam target | With coursework at 18/20 worth 60%, set the target to 17/20 and a 40% exam. The minimum exam grade is 15.5/20. For a 20/20 target, the result is unreachable. | Pending |
| Two remaining subjects | Enter 7/20 in 6-ECTS Mathematics in IMA Year 1 A1 Block 1. Confirm both remaining subjects are named. Multiply each proposed mark by its own ECTS, add the mathematics points, then divide by all block ECTS and check the target is reached. Repeat with a different target and an unreachable target. | Pending |
| Weights by source | Compare a matching course against its supplied coefficient sheet. For a course whose component weights are unavailable, check that the final-grade entry accepts a completed subject result and allows manual breakdown. | Pending |
| Persistence | Reload after entering grades and switch faculties and semesters. Prior entries stay scoped to their original programme and level. Check that legacy percentages convert to equivalent /20 grades. | Pending |
| Timetable and folder import | Open Academic desk in the public build. Select an extracted Moodle folder, find a known week and open its PDF. Check the group, time and room in the document. Changing the week leaves grades and credits unchanged. | Pending |
| Layout, install and offline | Check mobile width, keyboard focus, all four languages and both themes. Open the published page, allow its cache to load, then reopen it offline and calculate a grade. | Pending |
| GitHub and team checks | Verify the workflow on `main`, the deployed URL, and real reviewed PRs. Record swap issues, fixes and retests. | Pending |

## Source limitations

Check the rows against the applicable source when using the results for academic decisions. Finance M1/M2 uses the UFAR-linked PDF headed *Gestion*. Informatics M2 prints aggregate ECTS totals that conflict with some row-level choices. The timetable view opens PDFs and uses the dates indexed from the supplied documents. It does not turn the timetable tables into structured class records.

## Swap issues and fixes

Record the issue link, observation, fix, author and retest evidence for each genuine swap issue. The results are pending team verification.
