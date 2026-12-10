# Chat: block and unblock users (socket)

Use the socket connection the app already opens for chat (same token). No new connection or setup is needed.

## 1. Block a user

```dart
socket.emitWithAck('blockUser', {'userId': otherUserId}).then((res) {
  if (res['success'] == true) {
    // res['data'] = {chatId, userId, isBlockedByMe: true, isBlockedByOther}
  } else {
    showError(res['message']); // e.g. "User not found"
  }
});
```

## 2. Unblock a user

```dart
socket.emitWithAck('unblockUser', {'userId': otherUserId}).then((res) {
  // same response shape as blockUser, isBlockedByMe becomes false
});
```

## 3. Check the block status when a chat screen opens

```dart
socket.emitWithAck('getBlockStatus', {'userId': otherUserId}).then((res) {
  final data = res['data']; // {userId, isBlockedByMe, isBlockedByOther}
});
```

The chat details API response also already contains `isBlockedByMe` and `isBlockedByOther`.

## 4. Listen for changes (required)

Register this listener once, right after connecting. Both users get it on every device as soon as either user blocks or unblocks, whether that happened through the socket or through the REST API.

```dart
socket.on('blockStatusChanged', (data) {
  // data = {chatId, userId, isBlockedByMe, isBlockedByOther}
  // userId  = the other person
  // chatId  = their private chat, or null if they have none yet
  updateChatScreen(data);
});
```

## 5. What to show in the chat screen

| isBlockedByMe | isBlockedByOther | Show |
|---|---|---|
| false | false | Normal chat, input enabled |
| true | any | Input disabled, "You blocked this user", **Unblock** button |
| false | true | Input disabled, "You can't reply to this conversation" |

Don't tell the user that the other person blocked them by name; a neutral message is enough.

## 6. Good to know

- Only clients and guards can block. A user can't block themselves.
- Blocking someone who is already blocked is harmless (it still returns success).
- If a blocked user tries to send a message, the server refuses it and sends the existing `error` event: `"Messages are disabled because one user has blocked the other"`.
- The list of blocked users (for a settings screen) is REST only: `GET /api/v1/block/list` with the `token` header.
- The REST endpoints still work too: `POST /api/v1/block/:userId` and `DELETE /api/v1/block/:userId`. Use either the socket or REST, not both for the same action.
- If you can't use `emitWithAck`, use `socket.emit(...)` instead. The reply then arrives as the events `userBlocked`, `userUnblocked` or `blockStatus` (same shape), and errors arrive on `error`.
