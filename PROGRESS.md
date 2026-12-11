# Progress Log

This file keeps a simple record of daily improvements.

## 2026-12-11 — clearer visit timing on request cards

- Scheduled request cards now say when a visit is overdue or today, matching the owner overview. Future visits still say Booked for; completed visits keep their completion label. The overdue and today text is emphasized without relying on color alone.
- Added headless coverage for past, current, and future visit dates and the transition to completed. All thirteen workflow tests passed, along with JavaScript syntax and whitespace checks.
- Inspected isolated headless screenshots at 375×812, 768×1024, and 1440×900 with long sample names and dense notes. Date labels and actions stayed inside each card with no horizontal overflow or clipping.
- Next milestone: manual screen-reader review of the inquiry-to-repeat, deletion, and backup paths. Real-data recovery remains a pilot gate; review the customer hypothesis by December 27.

## 2026-12-10 — accepted quotes stay on the owner's radar

- The overview now shows accepted quotes that still need a visit date. A Ready to schedule count and To book filter lead to those requests, including accepted quotes with no follow-up date. Once a quote is accepted, its inquiry follow-up leaves Due and No date because scheduling is the next action; booking moves it to booked visits.
- Added headless checks for the accepted-to-booked handoff, an undated accepted quote, four waiting quotes, overview shortcuts, and the filter. All twelve workflow tests passed, along with JavaScript syntax and whitespace checks.
- Inspected isolated headless summary, overview, and filtered-list screenshots at 375×812, 768×1024, and 1440×900 with long sample names. Counts, controls, and cards remained readable with no horizontal overflow or clipped actions.
- Next milestone: manual screen-reader review of the inquiry-to-repeat, deletion, and backup paths. Real-data recovery remains a pilot gate; review the customer hypothesis by December 27.

## 2026-12-09 — visible focus after backup recovery

- Confirmed backup import and Start fresh now move keyboard focus to the updated request list after their action buttons become disabled or hidden. The list heading has a visible focus outline and enough scroll space to keep it fully in view.
- Added headless checks for focus and outline after both recovery paths. All eleven workflow tests passed, along with JavaScript syntax and whitespace checks.
- Inspected isolated headless import and reset screenshots at 375×812, 768×1024, and 1440×900. The focused heading and first requests or empty state stayed visible without horizontal overflow or clipping.
- Next milestone: manual screen-reader review of the inquiry-to-repeat, deletion, and backup paths, then address any findings. Real-data recovery remains a pilot gate; review the customer hypothesis by December 27.

## 2026-12-08 — undo a deleted sample request

- Deleting a request now shows a focused Undo delete action. It restores the most recently deleted request, including its quote, job, and reminder, to its original list position and saved browser state. Undo ends on tab reload, another deletion, or workspace replacement; earlier exported backups remain unchanged.
- Extended headless workflow coverage for restoration, latest-deletion behavior, reload, and confirmed backup import. All eleven workflow tests passed, along with JavaScript syntax and whitespace checks.
- Inspected isolated headless screenshots at 375×812, 768×1024, and 1440×900 with a long sample name. The notice and focused button remained in the panel with no horizontal overflow or clipping.
- Next milestone: manual screen-reader review of the inquiry-to-repeat, deletion, and backup paths. Real-data deletion and retention rules remain a pilot gate; review the customer hypothesis by December 27.

## 2026-12-07 — remove a mistaken request

- Edit details now offers Delete request for an existing sample request. A confirmation names the customer and explains that its quote, job, and repeat reminder are removed too. Cancel keeps the request; confirmation updates the overview and saved browser state. Earlier exported backups are unchanged and can be used to recover a mistaken deletion.
- Added headless coverage for keyboard confirmation, canceling safely, due-count and booked-visit updates, persistence after reload, and preservation of original Everyday Tools data. All eleven workflow tests passed, along with JavaScript syntax and whitespace checks.
- Inspected isolated headless edit-form screenshots at 375×812, 768×1024, and 1440×900 with a long customer name and dense notes. The action remained inside the panel with no horizontal overflow or clipped controls.
- Next milestone: manual screen-reader review of the inquiry-to-repeat, deletion, and backup paths. Real-data deletion and retention rules remain a pilot gate; review the customer hypothesis by December 27.

## 2026-12-06 — retry a failed browser save safely

- A failed browser save now offers Retry save when the workspace was read safely. If the write succeeds, the warning clears and the current session survives reload. If it still fails, the warning stays and points to backup export. Retry stays unavailable when saved data is unreadable, protecting the original bytes until import or Start fresh is confirmed.
- Added headless checks for a temporary failure recovering on retry, a persistent failure remaining exportable, and unreadable saved data remaining untouched. All ten workflow tests passed, along with JavaScript syntax and whitespace checks.
- Inspected isolated headless screenshots at 375×812, 768×1024, and 1440×900 with a long sample name and a failed retry. The warning actions stayed visible and no horizontal overflow or clipping was found.
- Next milestone: manual screen-reader review of the full workflow and backup recovery. Customer demand remains unvalidated; review the hypothesis by December 27.

## 2026-12-05 — clearer keyboard and backup announcements

- The Skip to workspace link now places keyboard focus on the main workspace, so the destination is clear before tabbing to its actions. Backup and restore messages now update one visible live status region instead of repeating the same message in two regions.
- Added a headless regression for skip-link focus, the next Tab stop, and backup status updates. All nine workflow tests passed, along with JavaScript syntax and whitespace checks.
- Inspected isolated headless screenshots after skip navigation at 375×812, 768×1024, and 1440×900. The focus outline and workspace content remained visible with no horizontal overflow or clipping.
- Next milestone: complete a manual screen-reader review of the inquiry-to-repeat and backup paths, then fix any issues found. Customer demand remains unvalidated; review the hypothesis by December 27.

## 2026-12-04 — research and pilot decision sheet

- Added a short sample-data research plan to test the four product assumptions with up to five solo cleaning providers, subject to owner approval for outreach. It lists tasks to observe, questions to ask, evidence to record, and a decision after the reviews.
- Added a separate real-data pilot gate covering product value, accessibility, privacy and deletion, owner access, save and recovery, operations and cost, and pilot scope. The current decision is no real-data pilot: those safeguards and customer evidence are incomplete. No outreach, hosting, paid service, or real customer data was used.
- Linked the decision sheet from the README and roadmap. Reviewed the links, current product and safeguard plans, and Git diff; all eight existing headless workflow tests passed. No app code or visual layout changed.
- Next milestone: manual screen-reader and keyboard review of the full workflow, then fix any issues found. Review the customer hypothesis by December 27, or sooner if approved research produces evidence.

## 2026-12-03 — booked jobs leave the inquiry due list

- Booking a job now removes its old inquiry follow-up date from the Due count, overview, filter, and request card. The booked visit stays visible; a repeat reminder can become due after the job is completed. Saved records and backup format are unchanged.
- Added a headless regression for inquiry → accepted quote → booked job → completed job → repeat reminder. All eight workflow tests passed, along with JavaScript syntax and whitespace checks.
- Inspected isolated headless screenshots at 375×812, 768×1024, and 1440×900 with a long customer name and a booked request carrying an old follow-up date. No horizontal overflow or clipped controls were found.
- Next milestone: finish the manual screen-reader review and prepare the private-pilot decision checklist. Customer demand remains unvalidated; review the hypothesis by December 27.

## 2026-12-02 — follow-ups without dates stay visible

- Open new or quoted requests without a follow-up date now appear in the owner overview, on their request cards, and under a No date pipeline filter. Overview shortcuts jump to the request; the full-list action appears when more than three need dates. Closed and booked work is excluded from this cue.
- Added headless checks for an empty No date view, one undated inquiry, four undated requests, overview navigation, the full-list filter, and removal from the queue after assigning a date. All seven workflow tests passed.
- Inspected headless screenshots at 375×812, 768×1024, and 1440×900 with four long sample names. The new section and filter wrapped without horizontal overflow or clipped controls.
- Next milestone: finish the manual screen-reader review and prepare a private-pilot decision checklist. Customer demand remains unvalidated; the next hypothesis review is due by December 27.

## 2026-12-01 — honest failed-save recovery

- When browser storage rejects a save, a persistent warning explains that changes are only in the open tab and links to backup export. The app no longer announces successful saving for inquiry, quote, job, or repeat actions when persistence fails.
- Added a headless regression check that forces browser storage to fail, confirms both an inquiry and quote decision stay exportable during the session, and verifies reload returns to the last saved state. All six workflow checks passed, along with JavaScript syntax and whitespace checks.
- Inspected the warning and backup control in isolated headless screenshots at 375×812, 768×1024, and 1440×900 with a long sample name. Narrowed the desktop warning after spotting overlap with a form button; the final views showed no horizontal overflow or blocked backup action.
- Next milestone: finish the manual screen-reader review and define a private-pilot decision checklist. Hosted recovery remains a later design and approval gate.

## 2026-11-30 — owner-first access design and scoped recovery check

- Defined a proposed first real-data access model: one owner and one workspace, explicit workspace membership checks, owner-only backup and destructive actions, lost-device and account-recovery flows, and cross-workspace test cases. This is design work; no account, hosting, or real-data feature was enabled.
- Added a headless regression check showing that unreadable prototype data remains untouched until Start fresh is confirmed. Canceling keeps it; confirming writes an empty prototype workspace and leaves the original Everyday Tools `dailyFocus` data intact.
- All five headless workflow tests passed after the new check. JavaScript syntax and whitespace checks passed. No frontend layout changed, so visual QA was not needed for this slice.
- Next milestone: test a failed-save recovery path and refine the pilot gate. Manual screen-reader review remains open.

## 2026-11-29 — safer backup identification and recovery plan

- Restore preview now names the selected backup and shows its export time when present. Older valid backups without that metadata remain importable and clearly say the time is unavailable; replacement counts and confirmation remain in place.
- Added a plain-language data lifecycle and recovery plan covering current browser-local limits, device loss, failed saves, invalid or older backups, interruption, deletion, and decisions needed before real customer records.
- All four headless workflow tests passed, including the new preview and older-file assertions. JavaScript syntax and whitespace checks passed. Inspected headless preview screenshots at 375×812, 768×1024, and 1440×900 with a long filename; no horizontal overflow or clipped import control was found.
- Next milestone: specify the minimum account/workspace access model and add recovery checks where this plan identifies concrete risks. A manual screen-reader review remains open.

## 2026-11-28 — named workflow editors

- Inquiry, quote, job, and repeat editors now expose their visible customer-specific heading as the form's accessible name. Opening quote, job, and repeat editors also announces whose work is being edited, matching the existing inquiry announcement.
- Extended the headless workflow check to verify the form names, customer announcements, and keyboard activation of an Edit details action. All four browser tests passed. Inspected headless screenshots at 375×812, 768×1024, and 1440×900 with a long sample name; the focused field stayed visible and no horizontal overflow was found.
- Next milestone: manual screen-reader review of the full inquiry-to-repeat and backup paths, followed by a data lifecycle and recovery design.

## 2026-11-27 — visible focus on opening workflow steps

- Opening an inquiry, quote, job, or repeat editor now scrolls the focused field into view immediately. Overview request shortcuts and the filtered-list reset also reveal their focused destination without a delayed scroll.
- Extended headless checks to verify focus is visible on entry as well as after saving or canceling. All four workflow tests passed. Inspected headless screenshots at 375×812, 768×1024, and 1440×900 with a long sample name; no horizontal overflow or clipped controls were found.
- Reviewed the product hypothesis for the month: the demo workflow is implemented and tested, but no cleaning-provider interviews, pilot use, or demand evidence exist. Kept the first audience provisional and reordered the roadmap around accessibility, data recovery, and access design before a pilot decision. Review again by December 27.
- Next milestone: manual screen-reader review of the complete workflow, then define the data lifecycle and recovery path for real customer records.

## 2026-11-26 — clearer accepted quotes

- A request card now says Quote accepted once the customer accepts, with a matching screen-reader name and a visible Schedule job action. The inquiry editor calls the broader stage Quote in progress, while a sent quote still says Quote sent. Saved request data and filters are unchanged.
- Extended the headless workflow check to distinguish sent and accepted card labels. All four browser checks passed. Inspected accepted-quote screenshots at 375×812, 768×1024, and 1440×900 with a long customer name; no horizontal overflow was found.
- Next milestone: broader screen-reader review of the complete workflow, followed by the monthly product-hypothesis check.

## 2026-11-25 — visible focus after request actions

- Saving or canceling an inquiry, quote, job, or repeat reminder now scrolls its request card into view before focusing it. If a stage change removes that card from the active filter, focus moves to the pipeline heading instead of disappearing offscreen.
- Added headless checks for visible focus after each editor and a filtered quote decline. All four browser tests passed. Inspected focused-card screenshots at 375×812, 768×1024, and 1440×900 with a long customer name; no horizontal overflow was found.
- Next milestone: a broader screen-reader review of the complete workflow.

## 2026-11-24 — errors beside their fields

- Validation messages now appear beside the affected inquiry, quote, job, or repeat-reminder field instead of at the bottom of the form. When both contact fields are blank, both email and phone are identified as needing attention; entering either clears the shared error.
- Added a headless regression check for error placement, focus, and invalid-state cleanup across all four forms. All three browser checks passed. Inspected error screenshots at 375×812, 768×1024, and 1440×900; no horizontal overflow was found.
- Next milestone: a broader screen-reader review of the full workflow.

## 2026-11-23 — clearer empty pipeline views

- The pipeline now distinguishes an entirely empty workspace from a search with no matches, no due follow-ups, and an empty status stage. Filtered empty views offer a Show all requests action that clears both the search and status filter.
- Extended the headless workflow check for the empty workspace, unmatched search, Due filter, Booked filter, and reset action. Both workflow checks passed. Inspected screenshots at 375×812, 768×1024, and 1440×900, including a long search term; no horizontal overflow.
- Next milestone: a broader screen-reader review and focused form-error coverage.

## 2026-11-22 — named request cards

- Each request card now announces its customer, service, and current stage when focus returns after saving or canceling an editor. The visible card layout is unchanged.
- Extended the headless workflow check to confirm the card's accessible name and returned focus after saving an inquiry and accepting a quote. Both workflow checks passed. Inspected card screenshots at 375×812, 768×1024, and 1440×900; a long name wrapped at phone width with no horizontal overflow.
- Next milestone: a broader screen-reader review and focused empty/error-state coverage.

## 2026-11-21 — backup restore regression check

- Expanded the isolated headless browser checks to cover exporting a sample backup, previewing its replacement count, rejecting an invalid file after a valid one, canceling restore without losing a newer request, and confirming a restore persists after reload.
- Both workflow checks passed. The app UI and saved-data format did not change; this adds a repeatable guard around the existing recovery path.
- Next milestone: a broader screen-reader review and focused empty/error-state coverage.

## 2026-11-20 — repeatable workflow check

- Added a headless browser regression check for the full sample workflow: inquiry, sent and accepted quote, booked and completed job, repeat reminder, reload, and due filter. It uses isolated browser data and a temporary local server.
- Added a pinned, development-only Playwright dependency and short run instructions. The app remains a static browser-local prototype with no paid service or hosted component.
- Ran the workflow check successfully, along with JavaScript syntax and Git whitespace checks. The next milestone is a broader screen-reader review and focused error, backup, and empty-state coverage.

## 2026-11-19 — clearer request actions

- Request-card buttons now announce the customer's name, so repeated actions such as Edit details or Edit quote are distinguishable in a screen reader's button list. Quote decisions and job completion also announce the action they take.
- Checked the names in a headless accessibility snapshot, opened a quote editor from its renamed action, ran JavaScript syntax and whitespace checks, and inspected headless screenshots at 375×812, 768×1024, and 1440×900. A long customer name and four-action card wrapped without horizontal overflow at phone width.
- Next milestone: a broader screen-reader pass and repeatable regression coverage for the inquiry-to-repeat workflow.

## 2026-11-18 — clearer section navigation

- The sidebar now marks the selected section as the current location after keyboard activation, browser history changes, and direct links. On narrow phones, the selected tab scrolls into view inside the navigation row.
- Checked keyboard Enter, direct-link loading, Back navigation, one current marker at a time, JavaScript syntax, and headless screenshots at 375×812, 768×1024, and 1440×900. No horizontal page overflow was found.
- Next milestone: broader screen-reader review and repeatable regression coverage for the full workflow.

## 2026-11-13 — clearer form errors and focus

- Connected inquiry, quote, job, and repeat-reminder validation messages to the invalid field. The field now reports its invalid state to assistive technology, and the message stays until that field changes or the form is retried.
- Made focus visible on a request card after saving or canceling an editor, so keyboard users can see where the workflow returned.
- Checked each form's required-field feedback, quote-to-job-to-repeat flow, saved reminder, focus return, JavaScript syntax, and headless error-state layouts at 375×812, 768×1024, and 1440×900. No horizontal overflow was found.
- Next milestone: keyboard-only and screen-reader review, then repeatable regression coverage of the complete workflow.

## 2026-11-12 — first-visit guide

- Added a short, four-step guide for trying inquiry, quote, booked visit, and repeat follow-up with sample details. It opens automatically for a new workspace and stays available as a collapsible reference for returning users.
- Linked the guide to the inquiry form and request pipeline without changing saved request or backup formats.
- Checked first load, reload, disclosure toggle, form link, JavaScript syntax, and headless layouts at 375×812, 768×1024, and 1440×900. No horizontal overflow was found.
- Next milestone: focused accessibility and regression checks for the complete workflow.

## 2026-11-07 — owner overview

- Added a compact overview of due inquiry and repeat follow-ups plus booked visits, ordered by date. Overdue dates are labeled plainly; empty lists explain what is missing.
- Each overview item opens its request in the pipeline. A new Due filter and links from longer overview lists make every due follow-up and booked request reachable.
- Checked default, long, dense, and empty data; date ordering; overdue visits; repeat reminders; list shortcuts; and focus after navigation. JavaScript syntax and headless screenshots passed at 375×812, 768×1024, and 1440×900 with no horizontal overflow.
- Next milestone: help a first-time owner understand the workflow, then add focused accessibility and regression coverage.

## 2026-11-06 — safer backup restore

- A selected backup is now checked before the Import button becomes available. The owner sees the number of requests by stage and how many current requests would be replaced, with a reminder to export a copy first.
- Invalid, unreadable, and oversized files cannot start replacement. Canceling confirmation keeps current requests; a confirmed import still saves and clears the selected file.
- Checked malformed and valid files, cancellation, confirmed replacement, JavaScript syntax, and headless layouts at 375×812, 768×1024, and 1440×900 with a long customer name. No horizontal overflow was found.
- Next milestone: a clearer owner overview and onboarding, then focused accessibility and regression checks.

## 2026-11-05 — repeat follow-ups

- Added a reminder date after a completed job so the owner can check in about another visit. Due repeat follow-ups now appear in the workspace count, with a clear due label on the request.
- Made reminders editable and removable, and included them in browser storage and JSON backups. Older backups without reminders remain readable; no message is sent automatically.
- Checked required-date feedback, saving and removing a reminder, due count, saved data, older backup validation, JavaScript syntax, and headless layouts at 375×812, 768×1024, and 1440×900, including a long customer name. No horizontal overflow was found.
- Next milestone: make backup and restore easier to understand and verify before relying on this browser-local prototype.

## 2026-11-04 — booked jobs

- Added visit scheduling after an accepted quote, including date validation and rescheduling. Marking a job complete closes its request and keeps the visit date visible.
- Included jobs in browser storage and JSON backups while keeping older job-free backups readable. Prevented edits that would leave a booked or completed job with a conflicting quote or request status.
- Checked quote acceptance, required-date feedback, booking, completion, persistence after reload, older backup compatibility, JavaScript syntax, and headless layouts at 375×812, 768×1024, and 1440×900 with no horizontal overflow.
- Next milestone: repeat-visit reminders and an owner-controlled backup path.

## 2026-11-03 — quote decisions

- Added a quote editor for each inquiry with a price, included work, and draft, sent, accepted, or declined status.
- Added quick customer-decision actions to sent quotes and a count of quotes awaiting replies. Booking now follows an accepted quote; declined quotes close the request and can be revised.
- Kept older saved requests and JSON backups readable while including new quotes in future exports. Updated demo requests to show sent and accepted quote examples.
- Checked quote validation, decisions, booking, persistence, backup export, older backup import, and browser errors in an isolated headless browser. Inspected quote screens at 375×812, 768×1024, and 1440×900 with long content and no horizontal overflow.
- Next milestone: schedule an accepted quote as a job and record its completion.

## 2026-10-29 — Service Business OS pivot

- Replaced the standalone daily mini-tool automation with a daily 8:30 AM heartbeat in this chat. Future runs focus on one home-service business product and use headless browser QA so Chrome does not appear on the desktop.
- Wrote the product brief and six-month roadmap. The first target is solo residential cleaning providers; the first workflow is inquiry to quote, job, follow-up, and repeat work.
- Built a browser-local prototype under `app/` with realistic demo requests, inquiry intake and editing, lead stages, follow-up dates, search and filters, visible backup import/export feedback, and a recovery path for unreadable saved data.
- Added a link from the original Everyday Tools home page to the new prototype while keeping all existing mini-tools available.
- Checked the prototype in a headless browser at 375×812, 768×1024, and 1440×900. Tested validation, saving, status changes, persistence, filtered views, backup feedback, recovery, and long-content wrapping. Checked the original home page at the same widths with no horizontal overflow.

## 2026-10-29

- Added Safe-to-Spend, a no-save mini-tool that sets aside entered bills, shows what remains, and turns it into a simple daily spending guide with example, copy, clear, and shortfall states.
- Added a Payday search shortcut so paycheck and safe-to-spend planning tools are easier to find.
- Updated the README and roadmap so the new money-planning helper and search shortcut are clear on GitHub.

## 2026-10-28

- Added Meal Cost Per Serving, a no-save mini-tool that turns a meal total and serving count into a per-plate cost, plus two- and four-serving estimates that are easy to copy.
- Improved Recipe Scaler with a built-in example, Clear action, and quieter copy/result states when the inputs are empty.
- Updated the README and roadmap so the new kitchen helper and recipe-planning polish are clear on GitHub.

## 2026-10-27

- Added Luggage Weight Check, a no-save mini-tool that compares a bag’s packed weight with an entered limit, shows room remaining, and copies a quick summary.
- Improved Bill Reminder with a built-in example, Clear action, and disabled copy/clear states when a reminder is not ready.
- Updated the README and roadmap so the new travel helper and bill-planning polish are clear on GitHub.

## 2026-10-25

- Added Price Per Use, a no-save mini-tool that shows an item's cost per use so far, expected cost per use, and the remaining uses needed to reach the estimate.
- Made every tool-card action button at least 44px tall and allowed long action labels to wrap, making buttons easier to tap and more resilient on small screens.
- Updated the README and roadmap so the new value helper and touch-target polish are clear on GitHub.

## 2026-10-24

- Improved Electricity Cost with a built-in space-heater example, Clear action, and blank/disabled states so it is easier to compare appliances without carrying over an old estimate.
- Improved Return Deadline with a built-in purchase example and Clear action, making receipt and exchange planning easier to try and reset.
- Updated the README and roadmap so the new demo and reset options are clear on GitHub.

## 2026-10-22

- Added Electricity Cost, a no-save mini-tool that turns a device's watts, daily use, and electricity rate into daily/monthly energy and a typical monthly cost.
- Improved Charge Time with a Clear action, disabled empty-state controls, and blank-state results so it is easier to switch between devices without retaining an old estimate.
- Updated the README and roadmap so the new energy helper and charge-time polish are clear on GitHub.

## 2026-10-21

- Added Commute Cost, a no-save mini-tool that turns distance, work days, MPG, and gas price into weekly and monthly fuel estimates.
- Improved Coupon Stack with a Clear action and disabled copy button until a shelf price is ready, making it easier to reset between purchases.
- Updated the README and roadmap so the new car-cost helper and checkout polish are clear on GitHub.
- Added Charge Time, a no-save mini-tool that estimates how long a device battery needs to reach a chosen target and provides a shareable estimate.
- Improved Packing Checklist and Grocery List with a disabled-until-useful “Copy remaining” action for unchecked items.
- Updated the README and roadmap so the new charging helper and list handoff polish are clear on GitHub.

## 2026-10-19

- Added Hourly Pay Check, a no-save mini-tool that turns annual salary, weekly hours, and working weeks into gross hourly, weekly, and monthly estimates.
- Made changing tool-search counts available to screen readers, so search and Favorites results are announced without moving focus.
- Updated the README and roadmap so the new pay-planning helper and accessibility polish are clear on GitHub.

## 2026-05-12

- Created the first version of Everyday Tools.
- Added Tip Splitter, Text Cleaner, and Daily Focus.
- Added the README and roadmap so the project is easy to understand on GitHub.

## 2026-05-13

- Added Reading Time, a mini-tool that estimates read time and word count.
- Improved Tip Splitter with clearer totals (tip amount + total with tip).
- Improved Daily Focus with clearer save/load/clear feedback.

## 2026-05-14

- Fixed a small mobile CSS issue and added a “Skip to tools” link for easier keyboard navigation.
- Pointed the in-app GitHub button to the actual repository.
- Added Unit Converter (miles/km, lb/kg, and °F/°C) with a one-click copy button.

## 2026-05-22

- Added a Countdown Timer mini-tool with presets, pause, and reset.

## 2026-05-23

- Added a Dark Mode toggle that follows system theme by default and can be saved per browser.
- Added a Packing Checklist mini-tool that saves your list and checkmarks locally.

## 2026-05-24

- Added a Random Picker mini-tool to choose one option from a list.
- Improved the theme toggle to cycle System / Dark / Light (saved in your browser).

## 2026-05-25

- Added Quick Notes, a scratchpad that auto-saves and can download as a .txt file.
- Added Password Ideas, a simple passphrase generator with copy.

## 2026-05-26

- Improved accessibility and mobile-friendly numeric inputs (better keyboards + clearer screen reader output).
- Added Habit Tracker, a weekly checkoff tool that saves in your browser.

## 2026-05-27

- Added Grocery List, a simple shopping list that saves in your browser.
- Added a tool search box so you can quickly filter the list.

## 2026-05-28

- Improved tool search with a live match count and an Escape-to-clear shortcut.
- Added Backup & Restore so you can download your saved tools as a file and restore them later.

## 2026-05-29

- Added a “/” keyboard shortcut to jump to tool search (plus a visible hint).
- Added Next Step, a mini-tool that suggests a simple thing to do right now.

## 2026-05-31

- Added Meeting Notes Cleaner, a mini-tool to tidy notes copied from calls (remove timestamps, speaker names, and messy bullets).
- Improved tool search with a one-click Clear button (in addition to Escape).
- Polished Backup & Restore with a selected-file display and clearer status messages.

## 2026-06-03

- Added Sleep Planner, a mini-tool that suggests bedtime options from a chosen wake-up time and saves the last setting in the browser.
- Added a Jump to a tool menu so people can move around the growing tool list faster, especially on smaller screens.
- Updated the README and roadmap to reflect the new tool and navigation polish.

## 2026-06-04

- Added Date Span, a mini-tool that shows total days, weekdays, and a simple weeks-plus-days breakdown between two dates.
- Improved Text Cleaner and Meeting Notes Cleaner with built-in example buttons plus clearer empty-state feedback.
- Updated the README and roadmap so the new tool and demo-friendly polish are documented clearly.

## 2026-06-05

- Added Percentage Helper, a mini-tool for quick tip, tax, markup, and discount math with a one-click copy summary.
- Improved long-page navigation with a Back to Top button and a jump menu that stays in sync with the current tool search.
- Updated the README and roadmap so today’s new tool and mobile polish are visible on GitHub.

## 2026-06-06

- Added Budget Splitter, a mini-tool that turns one total budget into safe-to-spend daily and weekly targets.
- Improved tool search with a visible count summary, a friendlier no-results state, and cleaner result rows on smaller phones.
- Updated the README and roadmap so today’s tool and interface polish are documented clearly on GitHub.

## 2026-06-20

- Added Event Countdown, a mini-tool that saves one important date, shows days and weeks remaining, and copies a shareable summary.
- Included Event Countdown settings in Backup & Restore so the saved date moves with other browser-based tools.
- Improved tool search with related words and a Ctrl/⌘ K shortcut, while keeping the existing “/” and Escape shortcuts.
- Updated the README and roadmap so the new tool and search behavior are clear to non-technical project owners.

## 2026-07-10

- Added Fuel Cost, a mini-tool that estimates gas money and gallons needed for a drive.
- Improved related-word search for older tools such as Packing Checklist, Grocery List, Password Ideas, Habit Tracker, Backup & Restore, and Meeting Notes Cleaner.
- Polished narrow-screen wrapping for long results, buttons, and checklist items so the tool cards stay easier to scan on phones.
- Updated the README and roadmap so the new tool and interface polish are visible on GitHub.

## 2026-07-12

- Added Time Zone Buddy, a mini-tool that compares a meeting time with common cities and copies a shareable summary.
- Improved Grocery List with copy and `.txt` download actions so saved shopping lists are easier to reuse outside the browser.
- Updated the README and roadmap so the new time zone and grocery export improvements are clear on GitHub.

## 2026-07-15

- Added Recipe Scaler, a mini-tool that adjusts ingredient amounts when serving counts change.
- Improved Packing Checklist and Grocery List empty states, including disabled actions when there is nothing to copy, download, or clear.
- Updated the README and roadmap so the recipe tool and list polish are easy to understand from GitHub.

## 2026-07-16

- Added Unit Price Compare, a mini-tool that compares two package prices and sizes to find the better deal.
- Added quick search chips for common groups like money, travel, lists, text, and time.
- Fixed hidden empty states so the no-results message only appears when a search has no matches.
- Updated the README and roadmap so the new shopping math tool and search polish are visible on GitHub.

## 2026-07-17

- Added Water Planner, a mini-tool that estimates a daily water target in ounces, cups, and bottles.
- Added a Health quick search chip and clearer selected states for quick search buttons.
- Added an inline favicon so the page no longer makes a missing favicon request.
- Updated the README and roadmap so today’s wellness tool and search polish are visible on GitHub.

## 2026-07-18

- Added Bill Reminder, a mini-tool that shows how many days remain before a bill is due and how much to set aside per week.
- Improved Packing Checklist with copy and `.txt` download actions so trip lists are easier to reuse outside the browser.
- Updated the README and roadmap so the new bill planning and packing export improvements are clear on GitHub.

## 2026-07-19

- Added Savings Goal, a mini-tool that turns a target amount, current savings, and target date into weekly and monthly savings targets.
- Improved Quick Notes with a copy action plus clearer disabled states when there is nothing to copy, download, or clear.
- Updated the README and roadmap so the new savings and notes improvements are visible on GitHub.

## 2026-07-22

- Added Paycheck Planner, a mini-tool that splits take-home pay into bills, savings, and daily spending money.
- Improved Random Picker with an example, a Clear action, and disabled states when there is nothing useful to pick, copy, or clear.
- Added copy actions for Tip Splitter and Reading Time so older high-use tools are easier to share.
- Updated the README and roadmap so today’s payday planning and copy-action improvements are visible on GitHub.
- Added Leave Time, a mini-tool that works backward from an arrival time to show when to leave and when to start getting ready.
- Improved Reading Time with a built-in example, a Clear action, and disabled empty-state actions.
- Updated the README and roadmap so the new appointment-planning and reading demo improvements are clear on GitHub.

## 2026-07-23

- Added Fee Calculator, a mini-tool that estimates take-home money after seller/platform fees, fixed fees, and shipping or materials.
- Improved Next Step with a built-in example, Clear action, and disabled copy/clear buttons until a suggestion exists.
- Updated the README and roadmap so the new fee estimate and Next Step polish are easy to understand from GitHub.

## 2026-07-27

- Added Price After Discount, a mini-tool that shows the final sale price after a discount and optional tax.
- Improved Password Ideas with a Clear action and disabled copy/clear buttons until a passphrase exists.
- Updated the README and roadmap so the new sale-price calculator and password polish are clear on GitHub.

## 2026-07-28

- Added Leftover Planner, a mini-tool that turns extra portions into meal counts and a simple use-by plan.
- Improved Daily Focus with copy and `.txt` download actions so the day’s top priorities are easier to reuse.
- Updated the README and roadmap so the new meal-planning and focus-export improvements are clear on GitHub.

## 2026-07-29

- Added Laundry Planner, a mini-tool that estimates when washer and dryer loads will be done.
- Added a Home quick search chip and related keywords so household tools are easier to browse.
- Updated the README and roadmap so the new laundry and search improvements are clear on GitHub.

## 2026-07-30

- Added Trash Day Planner, a mini-tool that shows the next pickup date, when to set bins out, and a copyable reminder.
- Improved Countdown Timer with an estimated ending clock time so timers are easier to plan around.
- Tightened stacked mobile result rows so labels and values do not leave large blank gaps.
- Updated the README and roadmap so the new pickup reminder and timer polish are clear on GitHub.

## 2026-07-31

- Added Pet Food Planner, a mini-tool that estimates how long food will last, a buy-more date, and weekly food use.
- Added a Pets quick search chip so pet-related helpers are easier to find as the tool list grows.
- Updated the README and roadmap so the new pet planning tool is clear on GitHub.

## 2026-08-01

- Added Plant Watering Planner, a mini-tool that shows the next watering day, reminder day, and whether a plant is due.
- Added a Plants quick search chip so houseplant helpers are easier to find as the tool list grows.
- Improved Habit Tracker with a copyable weekly summary and disabled empty-state actions.
- Updated the README and roadmap so the new plant reminder and habit polish are clear on GitHub.

## 2026-08-02

- Added Return Deadline, a mini-tool that shows the last day to return or exchange a purchase and copies a simple reminder.
- Added a Shopping quick search chip so return, sale-price, and unit-price helpers are easier to find.
- Updated the README and roadmap so the new return reminder and shopping search polish are clear on GitHub.

## 2026-08-06

- Added Subscription Cost, a mini-tool that compares recurring-plan price by month and year and shows a cancel-by date before renewal.
- Added a Subscriptions quick search chip so renewal and recurring-cost helpers are easier to find.
- Polished quick-search chip wrapping so the growing list stays easier to scan on small screens.
- Updated the README and roadmap so the new subscription tool and search polish are clear on GitHub.

## 2026-08-07

- Added Medication Refill, a mini-tool that estimates when a supply will run out and when to request a refill.
- Added a Medication quick search chip so refill planning is easier to find.
- Extended the tool icon colors and tightened small-screen quick-search wrapping for the larger chip list.
- Updated the README and roadmap so the new refill planner and search polish are clear on GitHub.
- Added Coffee Ratio, a mini-tool that estimates coffee grounds and tablespoons from water amount and brew strength.
- Added a Kitchen quick search chip so recipe, coffee, and leftover tools are easier to find.
- Polished the quick-search area with a clearer panel and steadier two-column chips on small phones.
- Updated the README and roadmap so the new coffee helper and search-chip polish are clear on GitHub.

## 2026-08-08

- Added Caffeine Cutoff, a mini-tool that estimates a latest caffeine time before bed and copies a simple summary.
- Improved Text Cleaner with a Clear action plus disabled copy/clear buttons when there is no text to reuse.
- Updated the README and roadmap so the new sleep-friendly planning tool and text-cleaner polish are clear on GitHub.

## 2026-08-09

- Added Borrowing Cost, a mini-tool that estimates simple interest, daily cost, and payback total before borrowing.
- Added a Loans quick search chip and clearer filtered-search summary text for the growing tool list.
- Extended tool icon color coverage for the larger card grid.
- Updated the README and roadmap so the new borrowing estimate and search polish are clear on GitHub.

## 2026-08-11

- Added Warranty Reminder, a mini-tool that shows when a product warranty ends and when to check repair or replacement options.
- Added a Car quick search chip so fuel, commute, warranty, and return-deadline helpers are easier to find.
- Updated the README and roadmap so the new warranty helper and search polish are clear on GitHub.

## 2026-08-12

- Added Paint Calculator, a mini-tool that estimates gallons needed for a simple room painting project.
- Improved Meeting Notes Cleaner with disabled copy/clear buttons when there are no notes to reuse.
- Updated the README and roadmap so the new painting helper and notes polish are clear on GitHub.

## 2026-08-13

- Added Pantry Shelf Life, a mini-tool that shows when an opened or bought pantry item should be used and when to remind yourself.
- Improved wrapped result text so long dates and status values stay easier to read when they wrap on smaller screens.
- Updated the README and roadmap so the new pantry helper and readability polish are clear on GitHub.

## 2026-08-14

- Added Umbrella Check, a mini-tool that turns rain chance, outing length, temperature, and wind into a simple carry-or-skip suggestion.
- Added a Weather quick search chip so weather-prep helpers are easier to find as the tool list grows.
- Improved Unit Converter with a built-in example, Clear action, and disabled empty-state copy/clear buttons.
- Updated the README and roadmap so the new weather helper and converter polish are clear on GitHub.
- Added Air Filter Reminder, a mini-tool that shows when a home air filter should be replaced and when to remind yourself.
- Added a Maintenance quick search chip so filter, warranty, paint, and home upkeep helpers are easier to find.
- Updated the README and roadmap so the new home-maintenance helper is clear on GitHub.

## 2026-08-16

- Added Tire Pressure Check, a mini-tool that compares recommended PSI with current PSI and shows whether to add air, release air, or leave tires alone.
- Completed Freezer Label, a mini-tool that makes a copyable frozen-food label with portions, frozen date, and use-by date.
- Added an All tools quick-search reset and a Food quick-search chip so the growing collection is easier to browse.
- Updated the README and roadmap so the new car, freezer, and search improvements are clear on GitHub.

## 2026-08-18

- Added Work Break Planner, a mini-tool that plans focus blocks, breaks, and a finish time.
- Added a Productivity quick-search chip so focus, timer, and next-action tools are easier to find.
- Updated the README and roadmap so the new work-session planner and search polish are clear on GitHub.

## 2026-08-19

- Added Parking Meter, a mini-tool that shows when paid parking expires and when to head back.
- Added an Errands quick-search chip and related keywords so parking, return-deadline, leave-time, and list helpers are easier to find.
- Updated the README and roadmap so the new parking reminder and search polish are clear on GitHub.

## 2026-08-20

- Added Coupon Stack, a mini-tool that checks two discounts plus tax before checkout.
- Added a Deals quick-search chip so coupon, discount, unit-price, and fee helpers are easier to find.
- Updated the README and roadmap so the new checkout helper and search polish are clear on GitHub.

## 2026-08-21

- Added Data Plan Check, a mini-tool that helps stretch phone or hotspot data until renewal.
- Added a Digital quick-search chip so data, subscription, password, notes, and backup helpers are easier to find.
- Improved Percentage Helper with a built-in example, Clear action, and quieter disabled states when fields are empty.
- Updated the README and roadmap so the new data-plan helper and calculator polish are clear on GitHub.

## 2026-10-14

- Added Emergency Fund Runway, a no-save mini-tool that shows how many months of essential costs current savings could cover, a target amount, and the remaining gap.
- Improved screen-reader navigation by giving every tool card a programmatic label tied to its visible heading.
- Extended tool icon color coverage for the growing 54-card collection.
- Updated the README and roadmap so the new planning tool and accessibility polish are clear on GitHub.

## 2026-10-15

- Added a saved Favorites system with an accessible star on every tool card and a Favorites filter that works together with text search.
- Included favorite tools in Backup & Restore so a personalized toolbox can move with other saved browser data.
- Improved keyboard navigation with a visible focus ring on jump-menu destinations and fixed tool-icon contrast in dark mode.
- Updated the README and roadmap so the favorites and accessibility improvements are clear on GitHub.

## 2026-10-16

- Added Trip Cost Split, a no-save mini-tool that divides a shared travel total and shows how to settle what one person already paid.
- Improved Fuel Cost with a Clear action and disabled empty-state buttons so stale estimates are easier to avoid.
- Extended tool icon color coverage for the growing 55-card collection.
- Updated the README and roadmap so the new trip helper and fuel polish are clear on GitHub.
