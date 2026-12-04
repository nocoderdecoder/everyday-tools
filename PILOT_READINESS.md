# Research and private-pilot decision sheet

Service Business OS is a browser-local prototype for sample records. This sheet separates learning whether solo residential cleaning providers want the workflow from deciding whether it is safe to handle real customer records. Writing a plan does not approve outreach, hosting, spending, publication, or a pilot.

## Current decision: no real-data pilot

As of 2026-12-04, the inquiry-to-repeat workflow and JSON backup work with sample data, but no cleaning provider has reviewed the product. There is no account, shared storage, device-loss recovery, record deletion flow, or completed manual screen-reader review. Keep the prototype on sample data only.

## Step 1: sample-data research, after owner approval

**Who and scope:** Ask the owner to approve outreach to up to five solo residential cleaning providers. Show only sample customers in a private walkthrough or locally controlled demo. Do not ask participants to enter their customers' contact details or install the prototype for real work.

**Tasks to observe, without teaching the controls:**

1. Capture a new inquiry and find its next action on a phone-sized screen.
2. Prepare a quote, record acceptance, and book a visit.
3. Find a due follow-up and an inquiry missing a date.
4. Complete a job, plan a repeat follow-up, and explain what an exported backup contains.

**Questions to ask after the tasks:** Where do these details live today? Which step takes time or causes missed work? What would make this useful enough to open between jobs? What would prevent trusting it with customer details? Which part would they still do elsewhere?

**Record evidence per participant:** Whether they currently lose time or work; task completion without a walkthrough; time to capture an inquiry; confusing labels or missing steps; their own words about the value of the focused flow, phone use, and trust. Record only consented, minimal research notes, with no customer records. Do not treat a polite compliment as intent to use.

**Research decision:** After five reviews, update the four assumptions in [PRODUCT.md](PRODUCT.md) with observed evidence. Continue this audience only if several providers describe the same costly problem and can complete the core flow without help. If not, revise the workflow or audience before building hosting. The owner decides whether research may start and whether to continue after the findings.

## Step 2: real-data pilot gates

All gates below need evidence and an explicit owner decision before any real customer details are entered. The first pilot should be a small, time-limited owner-only workspace; team access is a later question unless research changes that priority.

| Gate | Evidence required | State on 2026-12-04 |
| --- | --- | --- |
| Product value | Approved sample-data research with observed tasks and a written review of the four assumptions. | Missing; no participants yet. |
| Accessibility | Manual screen-reader and keyboard pass through inquiry, quote, job, repeat, backup, and error recovery; blocking issues fixed and rechecked. | Pending; automated focus checks exist. |
| Privacy and deletion | Plain-language notice for the owner, data minimization, record correction and deletion, retention period, and backup deletion rules. | Design started in [DATA_LIFECYCLE.md](DATA_LIFECYCLE.md); implementation missing. |
| Owner access | Implemented account recovery, workspace authorization, session revocation, and cross-workspace denial checks. | Design in [ACCESS_MODEL.md](ACCESS_MODEL.md); no accounts yet. |
| Save and recovery | Confirmed-save feedback; automatic backup and restore; measured recovery gap; second-device loss rehearsal; interrupted restore and deletion checks. | Browser-local export and failure warning exist; device-loss recovery missing. |
| Operations and cost | Named operator for incidents and support, backup monitoring, a rollback plan, and a cost estimate reviewed before enabling any hosting or paid service. | Not decided; no hosting authorized. |
| Pilot scope and consent | Named owner, participant count, duration, data scope, success measures, stop conditions, and explicit approval for outreach and real data. | Not approved. |

## Decision record to complete before a pilot

- Decision date and owner:
- Approved scope: sample-data research / real-data private pilot / neither
- Participants, duration, and permitted data:
- Evidence for each gate and remaining risks:
- Hosting and operating cost estimate, if relevant:
- Success measure and stop condition:
- Recovery and exit path, including how to export and erase data:
- Explicit approvals in this chat for outreach, real data, publication, and any paid service as applicable:

Do not mark a gate complete because this sheet exists. The next product work is a manual accessibility review and focused reliability fixes; the next hypothesis review is due by 2026-12-27.
