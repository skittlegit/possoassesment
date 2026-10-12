# Suggestions: gaps against prototype v3

The app already covers every screen in the HTML prototype. These are the behaviours from the prototype's v2/v3 changes that the app does not have yet. They are suggestions, not committed work. Suggested order: 1 and 2, then 3, then 4 and 5. Item 6 is optional.

## 1. Score status everywhere

- Give every score a method and a status: auto-scored, vendor, assessor, AI-assisted or panel; and final, assessor draft, awaiting assessor, unreviewed AI suggestion, in calibration or missing.
- Draft, pending and unreviewed AI scores should look different from final scores (for example, a dashed outline), with a legend.
- Executive summary: add a "how scored" row under the tool columns, and a "Before this can be signed off" list that links to each open item. Submitting with open items marks the summary as provisional.
- Scoring page: add a readiness view per person (ready for approval, waiting on a person, missing a tool) with counts.
- Report: show a draft banner while scores are open. Block Release and Send to HRIS until every score is final and the cohort is approved, and say why.

## 2. Faster assessor scoring

- Keyboard scoring: 1–5 to score the selected competency, J/K to move between competencies, Ctrl+Enter to submit and go to the next item, Ctrl+S to save.
- A "Draft saved hh:mm" indicator.
- Make evidence notes required for scores of 1 and 5 (show an inline error and disable Submit).
- Warn when a score is 1 point or more away from the participant's average on other tools, and show those other scores.
- A queue strip above the workspace: "Item 3 of 7 · 5 open", due date, next item and a Skip button.
- Link highlights to the rubric: clicking a highlight focuses that competency, and hovering a rubric card lights up its passages.
- AI review: add a banner saying "These are suggestions, not scores". Accepting a low-confidence score (below 3/5) should require a checkbox confirming the evidence was checked.
- Calibration: "Approve & release" should open a confirmation that lists who gets released and who stays held, and why.

## 3. Admin launch checklist and engagement status

- A launch checklist for engagements in set-up: client, participants, battery, competency mapping, scoring, communications, schedule, then review and publish.
- Each check is ready, a warning or a blocker, with an inline fix (invalid emails, duplicate, assessor not assigned, rubric not linked, missing reminders, not enough BEI slots).
- Weight totals and coverage are checked live from the matrix.
- Publish is disabled while any blocker remains, and warnings must be acknowledged before publishing.
- Engagement status flow: set-up → scheduled → live → closed, plus paused. Pausing asks for a reason. Closing requires typing CLOSE.
- "Needs attention" items should act in place: send a reminder and extend the deadline, assign an AI reviewer, assign BEI assessors.
- The audit log should record actions taken in the app (scores, overrides, approvals, publishes, reminders), with a filter by event type.
- Confirm before publishing weights or battery changes on a live engagement.

## 4. Participant journey and failure states

- A timeline on the dashboard: started, today, book BEI by, role play, 360° closes, window closes.
- A "Do next" card plus side cards for booking, upcoming sessions and waiting on raters.
- Status labels that say what they mean: Waiting for session, Blocked (opens after X), Action needed. Add a "What the labels mean" legend.
- Failure states in the players, each with a way to recover:
  - Offline: "saved on this device", Try again.
  - Autosave failed: retrying, Retry now, copy my answer.
  - Timer ran out: auto-submitted at hh:mm, with a reference number.
  - Upload rejected: over 10 MB, choose another file.
  - Calendar invite bounced: resend by email or SMS, or copy the link.
- Announce the last 10, 5 and 1 minutes to screen readers.

## 5. Richer individual report

- Overall score on a band scale, with the cohort rank.
- An "At a glance" strip: strengths, develop, readiness.
- Competency profile as a dot plot: the participant's score, the cohort range, the cohort average and band zones.
- Evidence by tool with method, status and who scored it.
- A development plan: next 3 months, 3–6 months, 6–12 months.
- Full, participant and manager versions.
- A footnote on how the scores were produced.

## 6. Demo-only controls (optional)

- A "Simulate a problem" menu that triggers the failure states in section 4.
- A "What's new" panel that links to the changed screens.
