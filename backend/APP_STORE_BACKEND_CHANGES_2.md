# App Store backend changes 2

## Task 1 — Account deletion

Updated the existing endpoint instead of adding another one.

- Route: `DELETE /api/v1/users/delete-my-account`
- Authentication: existing `token` header or bearer token
- Request body: none; an old password body is harmless but no longer required
- Available to unverified client and guard accounts as long as their access token is valid
- Blocks deletion when a regular booking or ad-hoc request is active, or when a withdrawal is pending
- Anonymizes personal profile data while preserving booking/payment references required for records
- Invalidates existing tokens by marking the user deleted and changing `passwordChangedAt`
- Removes block rows and email OTP rows
- Deletes locally stored profile, licence, diploma and company document files
- Deletes Firebase Auth users when a stored Firebase UID is available. Existing Apple users use their stored `appleId` as the Firebase UID. New Google and Apple users now store `firebaseUid`; old Google records do not contain a recoverable UID and cannot be deleted from Firebase by this backend.

Changed functions/files:

- `deleteMyAccount` and social sign-up data in `src/app/modules/user/user.service.ts`
- `deleteMyAccount` response in `src/app/modules/user/user.controller.ts`
- deletion middleware in `src/app/modules/user/user.route.ts`
- additive `firebaseUid` field in `src/app/modules/user/user.models.ts` and `src/app/modules/user/user.interface.ts`

Success response:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Je account is permanent verwijderd.",
  "data": null
}
```

Active-job error (`409`):

```json
{
  "success": false,
  "message": "Je account kan niet worden verwijderd zolang er een actieve opdracht loopt. Rond de opdracht eerst af of neem contact op met support."
}
```

Pending-payout error (`409`):

```json
{
  "success": false,
  "message": "Je account kan niet worden verwijderd zolang een uitbetaling in behandeling is. Wacht op de verwerking of neem contact op met support."
}
```

The global error handler may add the existing `statusCode`, `errorSources` and stack fields according to environment.

## Task 2 — Objectionable-content filtering

Added `src/app/utils/contentFilter.ts`. It masks whole-word, case-insensitive Dutch/English configured terms while leaving surrounding content unchanged. Extra terms can be supplied as comma-separated `CONTENT_FILTER_WORDS`.

Applied before saving:

- socket `sendMessage` text in `src/socketIo.ts`
- rating comments in `src/app/modules/Rating/rating.service.ts`
- profile names/about text, company names, and Google/Apple display names in `src/app/modules/user/user.service.ts`

No response fields or endpoint contracts were removed or renamed.

## Task 3 — Ad-hoc request wording and categories

Per the selected code-filter approach, no production data was changed. `GET /api/v1/sos/get-sos-list` keeps the existing response shape and excludes titles matching medical, ambulance, fire brigade, police, heart-attack, or first-aid categories in Dutch/English.

User-facing SOS/emergency wording in controllers, validation, service errors and the socket notification was changed to “ad-hoc request”. Existing route paths, database model names and socket event name `emergencyServiceNotification` remain unchanged for app compatibility.

No migration was created or run.

## Task 4 — Certificates and universal links

Added `public/.well-known/apple-app-site-association` and an explicit Express route that serves it as `application/json` without an application-level redirect.

Infrastructure remains open: on 2026-11-29, certificate verification still failed for both `https://socket.veiligr.nl` and `https://www.veiligr.nl` with a hostname mismatch. DNS/ingress certificates must be reissued outside this repository. The `www` ingress must also route the association path to this server (or serve the same file directly).

## Task 5 — Privacy policy and terms

Not changed. This repository does not contain the Next.js dashboard pages. The legal entity name, address and privacy email were not supplied. The dashboard repository still needs the requested `/privacy` and `/terms` text updates.

## Task 6 — Apple reviewer sign-up

Implemented the approved narrowly scoped OTP exception.

Set both variables to enable it:

- `APP_REVIEWER_EMAIL`
- `APP_REVIEWER_OTP`

When both are non-empty, only that exact email can use that exact fixed code during account creation. The email is not sent an OTP. The exception is not used by password-reset or other OTP flows. It is disabled when either variable is empty.

## Data/model changes

- Added optional `firebaseUid` to new user records created through Google or Apple.
- No database migration or production data update was run.
- Existing user records remain valid without this field.

## Verification

- `npm.cmd run build`: passed.
- Content-filter smoke test: passed for whole-word masking, case-insensitive matching and non-matching substrings.
- `git diff --check`: passed.
- VS Code diagnostics for changed TypeScript files: no errors.
- `npm.cmd run lint`: could not run because ESLint 9 has no `eslint.config.js`, `eslint.config.mjs` or `eslint.config.cjs` in the repository.
- Live certificate checks: failed as described in Task 4.
- No database mutation, deployment, live API request, Firebase deletion, email delivery, payment flow or App Store submission was performed.

## Open questions and external work

1. Supply the legal data-controller name, address and privacy email.
2. Update and deploy the dashboard privacy/terms pages.
3. Reissue the `socket.veiligr.nl`, `veiligr.nl` and `www.veiligr.nl` certificates and configure ingress routing.
4. Set reviewer OTP environment variables only in the review environment and remove them after review.
5. Decide whether old Google users should receive a one-time `firebaseUid` backfill; the UID is not recoverable from the currently stored password hash.

## Other issue not changed

The separate €4.99 organization-verification payment was not changed. Folding it into the first team-booking payment would require coordinated payment-service and app changes rather than a safe isolated backend edit.
