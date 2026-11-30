# Account and workspace access model

This is a proposed design for a future real-customer version of Service Business OS. The current browser-local `app/` has no accounts, shared workspace, or remote storage. This document does not authorize or enable hosting, sign-up, paid services, or real customer records.

## First release boundary

Start with one owner and one workspace. The owner can capture inquiries, prepare quotes, book jobs, plan follow-ups, and export or restore their workspace. Do not add team invitations to the first real-data release unless owner research shows a clear need. A solo operator should not have to configure roles before using the core workflow.

Each future request, quote, job, reminder, and backup belongs to exactly one workspace. The workspace has a stable identifier separate from its display name. Every signed-in action must resolve the actor's membership and workspace on the server before reading or changing records. A client-selected workspace ID alone must never grant access. Default to denying access when membership is missing, revoked, or uncertain.

## Proposed roles

| Action | Owner, first release | Team member, later option |
| --- | --- | --- |
| View and update inquiries, quotes, jobs, and reminders | Yes | Only if explicitly invited to this workspace. Scope to be decided from user research. |
| Export a full customer-data backup | Yes | No by default. |
| Restore a backup that replaces records | Yes, with preview and confirmation | No. |
| Invite, remove, or change members | Not needed until team access ships | No. |
| Delete the workspace or change ownership | Owner only, with a separate recovery plan | No. |

The table reserves future permissions; it does not imply that team access exists now. If a team role is added, define its exact record and action scope before implementation rather than treating it as a second owner.

## Owner access and recovery flows to design

1. **Sign in:** Choose an authentication method only after its recovery and operating cost are understood. Do not store passwords or session secrets in this repository or browser-local request backups.
2. **Lost device:** The owner signs in from a new device, checks the workspace identity, and sees the last confirmed saved state. The lost device's access can be revoked without deleting workspace records.
3. **Lost account access:** Provide a documented way to verify the owner and regain access. Recovery must not let someone with only a customer name or exported backup take over the workspace.
4. **Member departure, if team access ships:** Revocation stops further reads and writes. A member's removal must not erase the owner's customer history.
5. **Ownership change, if ever needed:** Require deliberate transfer and a recovery path. Avoid an ownerless workspace or a hidden second owner.

## Checks required before real records

- A request in workspace A cannot be read, updated, exported, or restored by an owner of workspace B, even when an ID is guessed or a link is copied.
- A revoked session or member cannot continue reading or saving data.
- A failed or interrupted save does not appear as successful; the owner can tell which changes were persisted.
- A lost-device rehearsal restores the latest confirmed state using a second device and revokes the first device's access.
- Import, deletion, and future ownership actions require the right role and preserve the recovery guarantees in [DATA_LIFECYCLE.md](DATA_LIFECYCLE.md).

## Decisions to make before implementation

- Authentication method, account recovery proof, session duration, and lost-device revocation.
- Where workspace data and backups live, who operates them, their cost, and the maximum acceptable recovery gap.
- Whether a team role is needed for the first pilot; if so, which exact tasks and records it can access.
- How invitation acceptance, member removal, and owner succession work if team access is added.
- How data export and workspace deletion interact with retention and backup copies.

Keep the current sample-data prototype separate from this future account model. A private pilot with real customer data remains gated on owner approval, tested access and recovery, and the pending manual screen-reader review.
