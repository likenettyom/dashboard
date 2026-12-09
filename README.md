# Élan 20

*Notes, moyennes et objectifs*

Élan 20 is a student calculator for UFAR with a gradebook, exam planner and academic desk. It supports Armenian, English, Russian and French, light and dark themes, and phone layouts. Grades are stored in the current browser. Older saved percentage grades are converted to equivalent grades out of 20.

## Open the app

1. Extract the ZIP. With Node.js 24 or later, run `npm start` from the extracted folder and open `http://localhost:3000/`. Choose **Create an account**, enter your email, make a password of at least eight characters, and choose your faculty and academic year. Save the recovery code, then log in. Your choices are the initial defaults for the gradebook and exam planner.
2. Open **Gradebook** and choose a faculty, level and semester. The catalogue shows all subjects automatically in block cards. Where a plan lists only semester groups, the workbook uses those groups. Enter your final grades directly and fill in only the electives you take.
3. In Informatics Year 1, the **Final grades** view follows the supplied workbook. A1 and A2 each show their own four blocks. Use **By assessment** for component-level grades. In the catalogue workbooks, a final mark entered in the workbook takes precedence while the separate assessment marks remain saved.

Student accounts are stored in the server’s SQLite database. The same account works across browsers. Grades and exam plans are stored per account in each browser. The sign-in address identifies the account and email verification is not enabled. **Forgot your password?** uses the recovery code shown at registration, issues a replacement code and signs out other sessions. There is no reset email.

## Administrator and hosting

Create the initial administrator from the server terminal. Replace the example address with yours and enter a password of at least 12 characters when prompted.

```sh
npm run create-admin -- admin@example.com
```

Sign in on the main login screen with the administrator account to open the admin panel. The administrator can view the student account list, faculty, year and registration date. Public registration creates student accounts. The database stores salted password hashes and digests of recovery codes and session tokens.

Deploy the app as a Node.js 24+ service with the start command `npm start`. Set `NODE_ENV=production` and `ELAN_PUBLIC_ORIGIN` to the exact public HTTPS origin. Mount a persistent volume and set `ELAN_DB` to a SQLite file path on that volume, for example `/var/data/elan.sqlite`. Set the same `ELAN_DB` when running the administrator command. Use one running service instance for the SQLite file. The host can supply `PORT`. For non-interactive admin initialization, pass `ELAN_ADMIN_PASSWORD` through the host’s secret manager for the command. Keep the database and its backups out of GitHub.

GitHub Pages can store and publish static files. Use the Node service address for this database-backed version. An existing browser-only account must register on the server. When the browser origin is the same, signing in with the previous email and password also reconnects that browser's earlier grades. Moving between origins leaves each browser’s earlier data at its original address.

Enter a whole or half-point grade from 0 to 20. A blank mark stays pending and 0 counts as a grade. Use the source coefficients where the app identifies a match. Where component weights are unavailable, enter the published final subject grade or add your own component weights. A final-grade entry at 100% represents the complete subject result. Manually selected weights use 5% increments. Source weights retain their original precision.

The weighted GPA is `Σ(subject grade × ECTS) / Σ(ECTS)` over completed subjects. The planning tools estimate the marks needed to reach a target. Board decisions and compensation rules depend on the applicable programme regulations. Consult **Academic desk → Exam rules** for the source PDFs.

## Catalogue and Moodle files

| Faculty | Bachelor | Master |
| --- | --- | --- |
| Law | Years 1–4 | M1 and M2, private/comparative law (P1) or public/criminal law (P2) |
| Informatics and Applied Mathematics | Years 1–4, including the supplied plans for Years 3 and 4 | M1 and M2, with source modules and elective choices |
| Finance | Years 1–4 | M1 and M2 from the [PDF linked by UFAR for Finance](https://www.ufar.am/storage/uploads/Maquettes_Finance_Master.pdf). Its heading says *Gestion* and the subjects match the Management plan. The app flags this discrepancy. |
| Management | Years 1–4 | M1 and M2 using the supplied corrected plan |
| Marketing | Years 1–4 | M1 and M2 |

Catalogue notes retain the source file and page where recorded. The Law 2026–2030 plan starts with the 2026-entry cohort. Check plan headers for cohort differences and verify estimates against your own programme. The Informatics M2 printed totals conflict with the individual rows. The calculator uses the row-level ECTS for the selected courses.

**Academic desk** indexes the supplied timetables, study plans, assessment coefficients and exam rules. Timetable filters find the PDF by week, faculty and level. Open the PDF to see the times, groups, rooms and class details printed there. Schedule filters and the gradebook operate independently.

The private local copy can open its bundled Moodle files. In the GitHub-ready version, open **Academic desk → Open your Moodle folder**, then select the extracted `Moodle` folder containing `01_Curricula` through `04_Timetables` in a browser that supports folder selection. The selected files are read in the browser for that session. Keep original Moodle PDFs and personal data out of the public repository.

## Feature ownership

Proposed split for the team to confirm. Replace pending entries with the actual reviewed PR links.

| Team member | Proposed feature | Main files | Reviewed PR |
| --- | --- | --- | --- |
| Albert | Assessment entry and simple average | `assessment-list.js`, `assessment-picker.js`, `simple-average.js` | Pending |
| Vahan | Weighted average and credit-weighted GPA | `weighted-average.js`, `credit-gpa.js` | Pending |
| Aren | Final exam target and assessment weights | `exam-planner.js`, `course-planner.js` | Pending |
| Sargis | Pass status and gradebook | `pass-status.js`, `weighted-gpa-core.js`, `multi-year-gpa.js` | Pending |
| Artem | Grade chart and CSV export | `grade-chart.js` | Pending |

## GitHub and demo checklist

- Use the team's [course repository](https://github.com/likenettyom/darnalusanox) and preserve the [course starter](https://github.com/iamdianaaa/ufar-app-starter) workflow. Put the GitHub-ready files alongside the repository's `index.html`.
- Confirm feature owners. Each student commits their own work on a feature branch, then a teammate reviews the pull request before merge.
- Publish the reviewed branch using GitHub Pages. Record the published URL after confirming it opens and the course workflow passes on `main`. Deployment of this update and the team's manual checks are pending.
- During the swap, try the assigned team's app and open at least three genuine issues. Record their links, the fixes and the retest results.
- In the seven-minute demo, show the app and let each team member explain their feature. Include the team's swap findings.

On a published HTTPS site, open the app in Chrome on Android or Safari on iPhone and add it to the home screen. The app caches its public shell after the first successful online load. Opening an authenticated workspace requires a connection to the server.

See [TESTING.md](TESTING.md) and [AI_USAGE.md](AI_USAGE.md). Élan 20 is an independent student project.
