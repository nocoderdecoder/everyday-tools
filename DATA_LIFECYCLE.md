# Data lifecycle and recovery plan

This is a design for the first real-customer version of Service Business OS, not a description of a released service. The current `app/` is a browser-local prototype for sample data only. It has no account, sync, server backup, or automatic recovery after device loss.

## What exists today

| Event | Current behavior | Limit |
| --- | --- | --- |
| First visit | Three sample requests are saved in this browser. | Clearing browser data removes them. |
| Edit a request | The complete request list is saved to one local storage key. | There is no cross-device copy or history. |
| A save fails | A persistent warning says changes are only in this tab and links to backup export. If the workspace was read safely, the owner can retry the write; the in-memory requests remain exportable. | Closing or reloading before a successful retry or export loses those changes; the prototype does not automatically retry. Retry is unavailable when saved data is unreadable. |
| Export | A JSON file contains the requests and an export time. | The owner must keep the downloaded file safe. |
| Import | The file is checked, then its name, export time when available, request counts, and replacement count are shown before confirmation. | Import replaces the whole list; it does not merge or undo. |
| Delete a request | The owner opens Edit details and confirms removal of the request and its linked quote, job, and repeat reminder from this browser. Undo restores the most recent deletion in the current tab. | Undo ends on reload, another deletion, or workspace replacement; earlier exported backups still contain their old copies. This is not a hosted deletion or retention policy. |
| Unreadable saved data | The app avoids overwriting it and offers backup import or Start fresh. | Recovery depends on an earlier valid export. |

The original Everyday Tools collection has separate browser data. Its storage keys and backup format are outside this product's migration plan.

## Intended real-data lifecycle

1. **Capture:** Collect only the customer name, one way to reply, service request, quote, job date, and follow-up details needed for the workflow. Explain where the data is stored before the first real record is entered.
2. **Save and access:** A signed-in owner should see only their workspace. Any future team member should receive an explicit role and only the access needed for their work. The proposed [owner-first access model](ACCESS_MODEL.md) defines the minimum boundary to test before implementing shared storage.
3. **Protect:** Use secure transport and protected storage for any hosted version. Keep secrets out of downloaded backups and repository files. The owner needs a clear explanation that an exported JSON file contains customer details and must be stored privately.
4. **Recover:** Define an automatic backup schedule, restore point, retention period, and tested device-loss path before a pilot. A new device must be able to recover the last confirmed saved state without relying on the lost device. State the maximum possible data loss in plain language.
5. **Correct and remove:** Let the owner correct a request, export their data, and remove a customer record. Define how removal affects backups and any later shared storage. Deletion and retention rules must be decided before collecting real records.
6. **Leave:** Provide a complete export and a clear workspace deletion path. Specify when active and backup copies are erased, and verify that the owner can actually retrieve a usable copy first.

## Recovery cases to prove before a private pilot

| Failure | Expected outcome | Verification |
| --- | --- | --- |
| Browser data is cleared or the device is lost | Owner signs in on another device and restores the latest available state. | Run a device-loss rehearsal with sample records. |
| A save fails | The app says the change is unsaved and preserves an exportable copy while the session remains open. | Browser-storage failure is covered in the prototype; network failure still needs testing if hosted storage is added. |
| A backup is invalid, too large, or from another version | Current records remain untouched; the reason is explained. | Automated rejection tests. |
| Owner selects an older backup | Show file identity, backup time, and replacement scope before confirmation. | Restore an older sample and verify the exact resulting records. |
| Restore or deletion is interrupted | The workspace ends in either the old or new valid state, never a partial mix. | Interrupt at each operation boundary. |
| Owner accidentally deletes a record | A documented recovery window or explicit no-undo warning applies. | Exercise deletion and recovery with sample records. |

## Decisions still needed

- Where real records live, which party operates that storage, and its cost. No hosting or paid service is authorized by this plan.
- How owners authenticate, recover access, and revoke a lost device.
- Whether a solo workspace can add team members, and the minimum permissions for each role.
- Backup frequency, retention, deletion timing, and the maximum acceptable data-loss window.
- Whether imports should remain whole-workspace replacement or support a reviewed merge flow.
- What the owner needs to disclose to their customers about storing contact and job details.

Do not invite real users or import customer records until these decisions are made, the recovery cases pass, the accessibility review is complete, and the owner approves a private pilot.
