# App Store Guideline 1.2 Backend Changes

## Summary

This change adds content reporting, user blocking, server-side block enforcement, moderation actions, and admin notifications without changing the existing booking report API.

All authenticated endpoints continue to use the existing `token` header and standard response envelope.

## New APIs

### Report content

`POST /reports/content`

```json
{
  "targetType": "user | message | review",
  "targetId": "object id",
  "reportedId": "user object id",
  "reason": "Harassment or abuse | Inappropriate or offensive content | Spam or scam | Fake profile or impersonation | Other",
  "details": "optional explanation; empty string is accepted"
}
```

The server verifies the content and stores the responsible user from trusted database data:

- `user`: `targetId` must match `reportedId`.
- `message`: the responsible user is read from `message.sender`.
- `review`: the responsible user is read from `rating.rater`.

Every report is saved with `targetType`, `targetId`, reporter, reported user, reason, details, status, and timestamps. Admin and super-admin accounts receive an in-app `report_received` notification.

### Block a user

`POST /block/:userId`

Body: `{}`

Blocking is idempotent. Blocking an already blocked user returns success. Self-blocking and invalid/non-existent users are rejected.

### Unblock a user

`DELETE /block/:userId`

Body: `{}`

Unblocking is idempotent. Unblocking a user who is not blocked returns success.

### List blocked users

`GET /block/list`

Response `data` is a plain array:

```json
[
  {
    "_id": "user object id",
    "fullName": "User name",
    "profileImage": "relative/path.jpg"
  }
]
```

### Moderate a report

`PATCH /reports/moderate/:reportId`

Admin/super-admin body:

```json
{
  "action": "remove_content | restrict_user | resolve"
}
```

- `remove_content` deletes a reported message or review. Removing a review recalculates the reviewed user's rating totals and average.
- `restrict_user` sets the reported user's existing `isBlocked` profile flag to `true`.
- `resolve` closes the report without deleting content or restricting a user.

The existing `PATCH /reports/update/:reportId` remains available and marks a report resolved.

## Existing API Compatibility

`POST /reports/create` was not changed. Its existing validation accepts the new booking reasons:

- `Inappropriate behaviour or harassment`
- `Safety concern`

Existing reasons continue to work.

## Chat Changes

The following responses now include:

```json
{
  "isBlockedByMe": false,
  "isBlockedByOther": false
}
```

- `GET /chat/get-chat-list` on every item in `data.chats`.
- `POST /chat/create-single-chat` in `data`.

Group chats always return both flags as `false` in the chat list. Blocking does not affect group messages.

The socket `sendMessage` event now rejects one-to-one messages when either participant has blocked the other. No message is created in that case.

## Booking and SOS Enforcement

- A single-guard booking is rejected when the client and selected guard have blocked each other.
- A guard cannot join a multi-booking job created by a user with whom a block exists.
- Blocked guards are excluded from new multi-booking job notifications.
- Authenticated guard search and top-rated guard listings exclude users blocked in either direction; anonymous listing behavior remains unchanged.
- Blocked guards are excluded from SOS routing.
- A blocked guard cannot join the client's SOS request directly.
- Group chats remain unaffected.

## Deleted Accounts

Block rows involving a user are removed after self-deletion and admin hard deletion.

## Review Author Clarification

In the rating schema:

- `rater` is the review author.
- `ratee` is the user being reviewed.

`GET /rating/all-rating/:userId` now includes both populated `rater` and `ratee`. The Flutter app should use `rater._id` as `reportedId` for a review report. For compatibility with the currently described app payload, the backend ignores an incorrect review `reportedId` and securely derives the responsible user from `rating.rater`.

## Data Model Changes

- Added a `Block` collection with a unique `(blockerId, blockedId)` index.
- Extended `Report` with `targetType` and `targetId`.
- Report status now supports `pending`, `reviewed`, and `resolved`.

## Verification

- TypeScript build: passed with `npm run build`.
- ESLint: could not run because the repository uses ESLint 9 but has no `eslint.config.js`, `eslint.config.mjs`, or `eslint.config.cjs`.
- No deployment or staging database migration was performed from the local workspace.
