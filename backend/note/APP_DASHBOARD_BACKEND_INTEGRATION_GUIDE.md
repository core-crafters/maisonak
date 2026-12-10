# Veiligr App + Dashboard Backend Integration Guide

> এই document mobile app, dashboard এবং DevOps developer-কে দিতে হবে। এটি backend-এর App Store review changes integrate করার implementation contract।

## 1. Important compatibility rules

- API base path: `/api/v1`
- Authenticated request header: `token: <access-token>`
- `Authorization: Bearer <access-token>`-ও backend গ্রহণ করে।
- Existing response envelope অপরিবর্তিত:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "...",
  "data": {}
}
```

- Error হলে app-কে HTTP status-এর পাশাপাশি `success === false` এবং `message` ব্যবহার করতে হবে।
- Existing route names remove/rename করা হয়নি। বিশেষ করে পুরোনো `sos`/`emergency-service` path এবং socket event compatibility-এর জন্য একই আছে। শুধু UI text-এ “SOS” বা “emergency service” দেখানো যাবে না।
- Existing data fields remove করা হয়নি। নতুন fields additive।

---

# 2. Mobile app changes

## 2.1 Account deletion — required

### API

`DELETE /api/v1/users/delete-my-account`

Headers:

```http
Content-Type: application/json
token: <access-token>
```

Body: পাঠাতে হবে না। Password আর প্রয়োজন নেই।

Success (`200`):

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Je account is permanent verwijderd.",
  "data": null
}
```

Active booking/ad-hoc request থাকলে (`409`):

```json
{
  "success": false,
  "message": "Je account kan niet worden verwijderd zolang er een actieve opdracht loopt. Rond de opdracht eerst af of neem contact op met support."
}
```

Pending payout থাকলে (`409`):

```json
{
  "success": false,
  "message": "Je account kan niet worden verwijderd zolang een uitbetaling in behandeling is. Wacht op de verwerking of neem contact op met support."
}
```

### App implementation

1. `Profiel > Instellingen > Account verwijderen` button-এ confirmation dialog দেখাতে হবে।
2. Confirm করলে API call করতে হবে।
3. শুধু `success === true` হলে:
   - local access/refresh token clear করতে হবে;
   - Firebase/local auth session sign out করতে হবে;
   - cached profile/chat/booking data clear করতে হবে;
   - login/welcome screen-এ নিতে হবে।
4. `409` বা অন্য error হলে backend-এর `message` সরাসরি user-কে দেখাতে হবে এবং local session clear করা যাবে না।
5. Request চলাকালে button disable রাখতে হবে, যেন duplicate request না যায়।

Backend account deletion-এর সময় personal profile data anonymize করে, local uploaded documents মুছে, block/OTP rows remove করে এবং Firebase UID জানা থাকলে Firebase Auth user delete করে। Completed booking/payment references legal/financial record হিসেবে থাকে।

---

## 2.2 Report content

Booking report-এর পুরোনো API অপরিবর্তিত:

`POST /api/v1/reports/create`

নতুন user-generated content report API:

`POST /api/v1/reports/content`

Headers:

```http
token: <access-token>
Content-Type: application/json
```

Request:

```json
{
  "targetType": "user",
  "targetId": "TARGET_OBJECT_ID",
  "reportedId": "RESPONSIBLE_USER_OBJECT_ID",
  "reason": "Harassment or abuse",
  "details": "Optional explanation"
}
```

Allowed `targetType`:

- `user`
- `message`
- `review`

Allowed `reason`:

- `Harassment or abuse`
- `Inappropriate or offensive content`
- `Spam or scam`
- `Fake profile or impersonation`
- `Other`

`details` optional; empty string accepted।

### Correct ID mapping

| Content | `targetId` | `reportedId` |
|---|---|---|
| User/profile | reported user `_id` | একই user `_id` |
| Chat message | message `_id` | message sender user `_id` |
| Review | rating/review `_id` | `rater._id` |

Backend trusted database record থেকে responsible user verify/derive করে। Review-এর ক্ষেত্রে app ভুল `reportedId` পাঠালেও backend `rating.rater` ব্যবহার করে; তবুও app-এ সঠিক `rater._id` পাঠাতে হবে।

### UI requirements

- User profile, one-to-one chat message এবং review item-এ **Report** action দিতে হবে।
- Reason selector এবং optional details field দিতে হবে।
- Success হলে response `message` দেখাতে হবে।
- Report API-কে booking report API দিয়ে replace করা যাবে না।

---

## 2.3 Block/unblock users

### Block

`POST /api/v1/block/:userId`

Body:

```json
{}
```

Already blocked হলেও success হয়; তাই app idempotentভাবে call করতে পারবে।

### Unblock

`DELETE /api/v1/block/:userId`

Body:

```json
{}
```

User blocked না থাকলেও success হয়।

### Blocked-user list

`GET /api/v1/block/list`

`data` একটি plain array:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "...",
  "data": [
    {
      "_id": "USER_OBJECT_ID",
      "fullName": "User name",
      "profileImage": "/uploads/profile/file.jpg"
    }
  ]
}
```

### App implementation

- Profile এবং one-to-one chat menu-তে Block/Unblock action দিতে হবে।
- Settings-এ blocked users screen বানিয়ে `GET /block/list` ব্যবহার করতে হবে।
- Block/unblock success হলে local chat/profile state refresh করতে হবে।
- Group chat block দ্বারা affected নয়।

---

## 2.4 Chat API and socket changes

### Chat list

Existing endpoint:

`GET /api/v1/chat/get-chat-list`

প্রতিটি `data.chats[]` item-এ নতুন fields:

```json
{
  "isBlockedByMe": false,
  "isBlockedByOther": false
}
```

### Create single chat

Existing endpoint:

`POST /api/v1/chat/create-single-chat`

Response `data`-তেও একই fields আছে:

```json
{
  "isBlockedByMe": false,
  "isBlockedByOther": false
}
```

### App behavior

- `isBlockedByMe === true`: composer disable করে “You blocked this user”/Dutch equivalent এবং Unblock action দেখাতে হবে।
- `isBlockedByOther === true`: composer disable করতে হবে; privacy-এর জন্য কে block করেছে সে বিষয়ে অপ্রয়োজনীয় detail দেখানো যাবে না।
- দুটোই false হলে existing chat behavior থাকবে।
- Group chat-এ backend সবসময় দুটো flag false দেয়।

### Socket `sendMessage`

Event name ও payload অপরিবর্তিত:

```json
{
  "chatId": "CHAT_OBJECT_ID",
  "text": "Message text",
  "file": []
}
```

Either participant অন্যজনকে block করলে backend message save না করে socket `error` event দেয়:

```json
{
  "message": "Messages are disabled because one user has blocked the other"
}
```

App-কে `error` event handle করে composer disabled state refresh করতে হবে। Optimistic message পাঠালে error-এর সময় pending bubble rollback/failed করতে হবে।

---

## 2.5 Review/rating integration

Existing endpoint:

`POST /api/v1/rating/create-rating`

Request shape অপরিবর্তিত। Backend এখন save করার আগে `comment`-এর objectionable words mask করে। App-এর নতুন request field দরকার নেই। Success response-এ server-returned comment থাকলে সেটিই authoritative।

Review list:

`GET /api/v1/rating/all-rating/:userId`

প্রতিটি review-তে populated `rater` এবং `ratee` ব্যবহার করতে হবে:

- `rater` = review author
- `ratee` = reviewed user
- Review report করার সময় `reportedId = review.rater._id`

---

## 2.6 Profile integration

Existing profile endpoints অপরিবর্তিত, যেমন:

- `PATCH /api/v1/users/update-my-profile`
- `PATCH /api/v1/users/guard-complete-profile`
- `PATCH /api/v1/users/client-complete-profile`
- `PATCH /api/v1/users/client-request-for-organization-verification`

Backend এখন `fullName`, `about` এবং applicable `companyName` save করার আগে objectionable words mask করে। Google/Apple display name-ও mask হয়।

App-এর করণীয়:

- নতুন request field প্রয়োজন নেই।
- Update success-এর পর backend response দিয়ে local profile replace করতে হবে; request-এর raw text দিয়ে local state overwrite করা যাবে না।

---

## 2.7 Ad-hoc request (existing SOS routes)

Backend compatibility-এর জন্য route names এখনো পুরোনো:

- `GET /api/v1/sos/get-sos-list`
- `POST /api/v1/sos/create-emergency-service`
- `GET /api/v1/sos/client-fetch-emergency-service`
- `GET /api/v1/sos/guard-fetch-emergency-service`
- `PATCH /api/v1/sos/guard-join-emergency-service/:serviceId`

App UI-তে নিচের শব্দ ব্যবহার করা যাবে না:

- SOS alarm
- emergency service
- medical emergency
- fire emergency
- police emergency

ব্যবহার করতে হবে:

- Feature name: **Ad-hoc verzoek**
- Notification title: **Ad-hoc verzoek ontvangen**
- Suggested body: **Een klant in de buurt heeft dringend een beveiliger nodig.**
- Clear disclaimer: এটি emergency service নয়; immediate danger হলে 112 call করতে হবে।

`GET /get-sos-list` response shape অপরিবর্তিত, কিন্তু backend medical, ambulance, fire brigade, police, heart-attack এবং first-aid category title filter করে। App-এ hard-coded emergency categories রাখা যাবে না; সবসময় API list render করতে হবে।

Socket event compatibility-এর জন্য event name এখনো:

`emergencyServiceNotification`

Event message এখন:

```json
{
  "message": "Ad-hoc verzoek ontvangen",
  "data": {}
}
```

App-কে event name rename না করে UI label/text update করতে হবে।

Blocked client/guard pair-এর মধ্যে booking, guard search, one-to-one messaging এবং ad-hoc join backend reject/filter করে। Error হলে backend `message` দেখাতে হবে।

---

## 2.8 Apple reviewer OTP

Existing sign-up flow:

1. `POST /api/v1/users/create`
2. `POST /api/v1/users/create-user-verify-otp`

Request/response shape অপরিবর্তিত। Review environment-এ backend variables set থাকলে নির্দিষ্ট reviewer email নির্দিষ্ট fixed OTP ব্যবহার করতে পারবে:

```text
APP_REVIEWER_EMAIL=<one exact reviewer test email>
APP_REVIEWER_OTP=<fixed code>
```

Rules:

- দুটো variable non-empty না হলে bypass সম্পূর্ণ disabled।
- শুধু account-creation OTP flow-এ কাজ করে।
- Password reset বা অন্য OTP flow-এ কাজ করে না।
- App-এ email/code hard-code করা যাবে না। Reviewer credentials App Review Notes-এ দিতে হবে।
- Review শেষ হলে environment variables remove/rotate করতে হবে।

---

# 3. Dashboard changes

## 3.1 Report moderation UI

Admin report list existing API:

`GET /api/v1/reports/`

Admin/super-admin moderation API:

`PATCH /api/v1/reports/moderate/:reportId`

Request:

```json
{
  "action": "remove_content"
}
```

Allowed actions:

- `remove_content`: reported message/review delete করে; review হলে rating totals/average recalculate করে।
- `restrict_user`: reported user's existing `isBlocked` account flag true করে।
- `resolve`: content/user change না করে report close করে।

Old API এখনো supported:

`PATCH /api/v1/reports/update/:reportId`

এটি report resolved করে। নতুন dashboard action buttons-এর জন্য `/moderate/:reportId` ব্যবহার করা উচিত।

Dashboard report table/detail-এ দেখাতে হবে:

- `targetType`
- `targetId`
- reporter
- reported user
- reason
- details
- status (`pending`, `reviewed`, `resolved`)
- created/updated timestamps

Admin notification type `report_received` এলে reports list refresh বা notification link দিতে হবে।

---

## 3.2 SOS management wording

Admin API paths compatibility-এর জন্য একই:

- `POST /api/v1/sos/create-sos-service`
- `PATCH /api/v1/sos/update-sos-service/:sosId`
- `GET /api/v1/sos/admin-fetch-emergency-service`

Dashboard labels-এ “SOS service”/“emergency service” বদলে **Ad-hoc request type** এবং **Ad-hoc request** ব্যবহার করতে হবে। Medical/fire/police ধরনের নতুন category create করা যাবে না। Recommended security-related categories:

- Iemand volgt me
- Verdachte persoon
- Onveilige situatie
- Begeleiding nodig

Existing database data backend list response-এ filter হয়; database migration চালানো হয়নি। Admin চাইলে পরে data review করে categories rename/deactivate করতে পারে, কিন্তু production data change review ছাড়া করা যাবে না।

---

## 3.3 Terms page

Public URL login ছাড়া accessible থাকতে হবে:

`https://dashboard.veiligr.nl/terms`

“User Conduct” section-এ অন্তত নিচের অর্থের clause Dutch/English-এ যোগ করতে হবে:

> We have no tolerance for objectionable content or abusive users. Users can report content and block other users in the app. We review reports within 24 hours and may remove content and suspend or delete accounts that break these terms.

App Store metadata-তে যে URL দেওয়া হবে সেটি public browser এবং in-app WebView উভয় জায়গায় test করতে হবে।

---

## 3.4 Privacy page

Public URL login ছাড়া accessible থাকতে হবে:

`https://dashboard.veiligr.nl/privacy`

Must include:

1. Legal data-controller entity name.
2. Full address.
3. Privacy contact email.
4. Processors:
   - Google Firebase — authentication and push notifications
   - Google Maps Platform
   - Stripe — payments
   - Hosting provider
   - PayPal, only if guard payouts actually use it
5. Processors user data এই policy-এর সমমানের standard-এ protect করে—এমন statement।
6. Account deletion path: `Profiel > Instellingen > Account verwijderen`।
7. Deletion-এর সময় personal data মুছে/anonymize হয়, কিন্তু completed bookings, payments, payouts এবং invoices legal/financial কারণে retain হতে পারে।
8. সম্ভব হলে Dutch version primary রাখতে হবে।

Legal entity name/address/privacy email এখনও owner থেকে নিতে হবে; অনুমান করে লেখা যাবে না।

---

# 4. DevOps/server changes

## 4.1 Required environment variables

Optional content filter extension:

```text
CONTENT_FILTER_WORDS=comma,separated,extra,terms
```

Apple reviewer exception:

```text
APP_REVIEWER_EMAIL=reviewer@example.com
APP_REVIEWER_OTP=123456
```

Secrets source control-এ commit করা যাবে না। Reviewer variables review environment-এ সীমাবদ্ধ রাখতে হবে।

## 4.2 TLS certificates — still blocking

The backend code cannot fix ingress certificates। Certificate checks failed for:

- `https://socket.veiligr.nl`
- `https://www.veiligr.nl`

Required:

- `socket.veiligr.nl` certificate SAN-এ exact hostname বা valid wildcard থাকতে হবে।
- `veiligr.nl` এবং `www.veiligr.nl`-এ valid certificates install করতে হবে।
- নিচের command `-k` ছাড়া pass করতে হবে:

```powershell
curl.exe -v https://socket.veiligr.nl
curl.exe -v https://www.veiligr.nl
```

Chat App Store review-এর আগে real iOS device-এ TLS-verified socket connection দিয়ে test করতে হবে।

## 4.3 Universal links

Backend file/route তৈরি আছে:

`/.well-known/apple-app-site-association`

Expected production URL:

`https://www.veiligr.nl/.well-known/apple-app-site-association`

Expected exact JSON:

```json
{
  "applinks": {
    "apps": [],
    "details": [
      {
        "appID": "26QA36N59F.nl.dnvgroep.veiligr",
        "paths": ["/app/*"]
      }
    ]
  }
}
```

Requirements:

- HTTP `200`
- `Content-Type: application/json`
- no redirect
- no `.json` extension
- public access
- `www` ingress path backend-এ route করতে হবে অথবা একই file edge/web server থেকে serve করতে হবে

Verification:

```powershell
curl.exe -i https://www.veiligr.nl/.well-known/apple-app-site-association
```

---

# 5. Backend behavior that needs no app API change

নিচের enforcement backend নিজে করে; app শুধু error `message` correctly show করবে:

- Either-direction block থাকলে one-to-one message reject।
- Blocked client/guard pair-এর single-guard booking reject।
- Blocked guard multi-booking job join করতে পারে না।
- Blocked guards new multi-booking notification পায় না।
- Authenticated guard search/top-rated list blocked pair exclude করে।
- Blocked guards ad-hoc routing থেকে exclude হয়।
- Blocked guard client-এর ad-hoc request join করতে পারে না।
- Group chat block দ্বারা affected নয়।
- Self/admin hard deletion-এর সময় related block rows remove হয়।
- Chat/review/profile objectionable words backend mask করে, request reject করে না।

---

# 6. Data/model notes

- `Block` collection: unique `(blockerId, blockedId)` pair।
- `Report` additions: `targetType`, `targetId`; status supports `pending`, `reviewed`, `resolved`।
- `User` addition: optional `firebaseUid` for new Google/Apple registrations।
- Existing users নতুন field ছাড়া valid থাকে।
- Existing old Google users-এর Firebase UID password hash থেকে recover করা যায় না; প্রয়োজন হলে separate backfill decision লাগবে।
- কোনো production migration/data update run করা হয়নি।

---

# 7. Release checklist

## Mobile app

- [ ] Account deletion button API-এর সঙ্গে connected
- [ ] Success-এর পর local/Firebase sign-out এবং cache clear
- [ ] Deletion `409` message handled
- [ ] User/message/review report UI implemented
- [ ] Review report uses `rater._id`
- [ ] Block/unblock/profile/chat actions implemented
- [ ] Blocked users list implemented
- [ ] Chat block flags parsed and composer disabled
- [ ] Socket `error` event handled
- [ ] Ad-hoc wording applied everywhere
- [ ] Emergency categories hard-coded নয়
- [ ] 112 disclaimer visible
- [ ] Privacy/terms links open publicly
- [ ] Reviewer credentials placed only in App Review Notes

## Dashboard

- [ ] Report fields displayed
- [ ] `remove_content`, `restrict_user`, `resolve` actions implemented
- [ ] `report_received` notification linked/refreshed
- [ ] SOS labels changed to Ad-hoc wording
- [ ] Terms clause published
- [ ] Privacy controller details and processors published
- [ ] `/privacy` and `/terms` work without login

## DevOps/backend deployment

- [ ] Backend changes deployed
- [ ] `APP_REVIEWER_EMAIL` and `APP_REVIEWER_OTP` configured only if needed
- [ ] Optional `CONTENT_FILTER_WORDS` reviewed
- [ ] Socket certificate fixed and verified
- [ ] Root/www certificates fixed and verified
- [ ] AASA URL returns 200 JSON without redirect
- [ ] Smoke-test report/block/delete/chat/ad-hoc flows
- [ ] Test Apple and Google account deletion
- [ ] Test pending payout and active job deletion errors
- [ ] Remove/rotate reviewer OTP after review

---

# 8. Known remaining external items

1. Dashboard source was not present in this backend repository, তাই `/privacy` ও `/terms` code এখানে update করা হয়নি।
2. Legal controller name, address এবং privacy email এখনও সরবরাহ করা হয়নি।
3. TLS certificates infrastructure/hosting panel থেকে fix করতে হবে।
4. Existing Google users-এর Firebase UID backfill করা হয়নি।
5. Separate €4.99 organization-verification fee unchanged; এটিকে first team-booking payment-এর সঙ্গে merge করতে app + payment backend coordinated change লাগবে।
6. ESLint 9 config repository-তে নেই; TypeScript build pass করেছে, কিন্তু lint configuration আলাদা করে ঠিক করতে হবে।

## Backend validation already completed

- TypeScript build passed: `npm.cmd run build`
- Changed-file diagnostics: no errors
- Content-filter smoke test passed
- `git diff --check` passed
- Live TLS checks failed as documented above
