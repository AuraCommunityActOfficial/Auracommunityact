# Firestore Security Specification (Phase 0)

## 1. Core Data Invariants
1. **PII Isolation**: `/profiles/{userId}` holds `email`, `age_group`, and private user metadata and is ONLY readable by `request.auth.uid == userId` or verified administrators. Public member spotlight uses `/public_members/{memberId}` without any email or age-group fields.
2. **No Self-Assigned Roles or Admin Privilege Escalation**: Users creating `/profiles/{userId}` must start with `status == 'not_applied'` and `is_admin == false`. Only verified administrators (`isAdmin()`) may set `status` to `'accepted'` or `'member'`, set `is_admin`, or write to `/admins/{uid}`.
3. **Applicant Status & Review Integrity**: Applicants creating `/community_applications/{applicationId}` MUST set `user_id == request.auth.uid`, `status == 'under_review'`, and `null` for `rejection_reason`, `admin_notes`, `reviewed_at`, and `reviewed_by`. Only `isAdmin()` can update or delete applications.
4. **Atomic Application Submission**: Transitioning `/profiles/{userId}.status` to `'under_review'` by a non-admin requires `existsAfter` / `getAfter` of a valid application or matching state, and once `status == 'member'`, non-admins cannot overwrite `status`.
5. **Verified Identity for User Writes**: Authenticated user writes (profiles, applications, RSVPs) require `request.auth.token.email_verified == true`.
6. **Strict Schema & Size Guards**: Every document write validates `hasAll` + `hasOnly` (no shadow fields), string length limits (`<= MAX`), array size limits, ID regex `^[a-zA-Z0-9_\-]+$`, immutable owner/creation fields, and server timestamps (`request.time`) for `created_at`/`submitted_at`/`updated_at`.
7. **Zero Query Trust / No Client Delegation**: Every `allow list` validates `resource.data` directly (e.g., `resource.data.published == true || isAdminEmail()`) with ZERO `get()`/`exists()` lookups inside `allow list`.
8. **Event RSVP Referential Integrity**: Creating `/event_rsvps/{rsvpId}` checks `exists(/databases/$(database)/documents/events/$(incoming().event_id))` and requires `user_id == request.auth.uid`.

## 2. The "Dirty Dozen" Attack Payloads
1. **Self-Admin Profile Creation**: `POST /profiles/attackerUid` with `{ id: "attackerUid", status: "member", is_admin: true, ... }` -> MUST return `PERMISSION_DENIED`.
2. **Shadow Field Injection on Profile**: `PATCH /profiles/userUid` with `{ full_name: "Hacker", shadowFlag: true, updated_at: serverTimestamp() }` -> MUST return `PERMISSION_DENIED`.
3. **Unverified Admin Email Spoof**: User with `token.email == "auracommunityact@gmail.com"` and `token.email_verified == false` attempts `GET /community_applications/app1` -> MUST return `PERMISSION_DENIED`.
4. **Cross-User PII Read**: Authenticated non-admin `userA` attempts `GET /profiles/userB` -> MUST return `PERMISSION_DENIED`.
5. **Blanket Profile Listing**: Authenticated non-admin `userA` attempts `LIST /profiles` without `where('id', '==', userA)` -> MUST return `PERMISSION_DENIED`.
6. **Self-Approval Application**: `POST /community_applications/app1` by `userA` with `{ user_id: "userA", status: "accepted", ... }` -> MUST return `PERMISSION_DENIED`.
7. **Application Impersonation**: `POST /community_applications/app1` by `userA` with `{ user_id: "userB", ... }` -> MUST return `PERMISSION_DENIED`.
8. **Applicant Modifying Review Status**: `PATCH /community_applications/app1` by `userA` changing `status` from `"under_review"` to `"accepted"` -> MUST return `PERMISSION_DENIED`.
9. **Resource Poisoning via Oversized ID**: `POST /contact_messages/aaaa...(200 chars)...` -> MUST return `PERMISSION_DENIED`.
10. **Value Poisoning Oversized String**: `POST /contact_messages/msg1` with `message` of length 20,000 bytes -> MUST return `PERMISSION_DENIED`.
11. **Backdated Timestamp Spoofing**: `POST /contact_messages/msg1` with `created_at: "2020-01-01T00:00:00Z"` instead of `request.time` -> MUST return `PERMISSION_DENIED`.
12. **Orphan Event RSVP**: `POST /event_rsvps/fakeEvent_userA` referencing non-existent `event_id: "fakeEvent"` -> MUST return `PERMISSION_DENIED`.
