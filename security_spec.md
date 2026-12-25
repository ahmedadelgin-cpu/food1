# Security Specification — Abu Kayan Restaurant (مطعم أبو كيان)

## 1. Data Invariants
1. **Default Deny**: Any unmatched path (including `/test/connection`) denies all reads and writes.
2. **Order Ownership & PII Isolation**: An order document in `/orders/{orderId}` stores PII (`customerName`, `customerPhone`, `customerAddress`). Only the verified creator (`userId == request.auth.uid`) or an authorized verified admin (`isAdmin()`) may `get` or `list` an order.
3. **Admin Authorization**: Admin privileges require `request.auth.token.email_verified == true` AND either the bootstrapped email `ahmed.adelgin@gmail.com` or an existing `/admins/{uid}` document. Client writes to `/admins` are strictly forbidden.
<!-- coderabbit-ai-generated:v1 -->

<!-- coderabbit-ai-generated-section:v1:4ac7cd447a6f1897b4902b5b87447686c54353af0d25c43ab0348b07815f09eb -->

4. **Order Creation Integrity**: Creating an order requires a verified user, matching `userId == request.auth.uid`, initial status `'قيد الانتظار ⏳'`, zero initial cancellation/refund fees, bounded `items` (1..25) with a first-element schema check, exact allowed keys (no shadow fields), and server timestamps (`request.time`). Firestore rules cannot validate every member of a list, so the client sanitizes items before writing and the admin and tracking UIs filter malformed stored items so one bad record can’t break rendering.

<!-- /coderabbit-ai-generated:v1 -->
5. **Action-Based Order Updates & Terminal Locking**:
   - Customers may only transition their own order from `'قيد الانتظار ⏳'` to `'ملغي بخصم 10% ❌'`, touching only `['status', 'cancellationFee', 'refundAmount', 'updatedAt']`.
   - Admins may update `['status', 'cancellationFee', 'refundAmount', 'updatedAt']` while keeping all immutable fields intact.
6. **Public Menu Safety**: `/menuItems/{itemId}` and `/menuHidden/{itemId}` contain zero PII. `list` queries enforce `resource.data.active == true || isAdmin()` and `resource.data.hidden == true || isAdmin()`. Only admins may create, update, or delete menu items or hidden markers.
7. **No Base64 / No Oversized Strings**: Every string has strict `.size()` limits and `menuItems.img` requires an `http://` or `https://` URL (`<= 500` chars).

## 2. The "Dirty Dozen" Malicious Payloads
1. **Unauthenticated Order Read**: Anonymous user calls `getDoc(doc(db, 'orders', 'order1'))` -> DENIED.
2. **Cross-User Order Read (PII Leak)**: Verified user B calls `getDoc(doc(db, 'orders', 'userA_order'))` -> DENIED.
3. **Cross-User Order List (Query Trust Attack)**: Verified user B runs `getDocs(collection(db, 'orders'))` without scoping to `userId == uid` -> DENIED.
4. **Identity Spoofing on Order Create**: User A submits order with `userId: 'userB'` -> DENIED.
5. **Shadow Field Injection on Order Create**: User A submits order with extra field `isPaid: true` -> DENIED.
6. **Status Shortcutting on Order Create**: User A submits order with `status: 'تم التسليم بنجاح ✅'` -> DENIED.
7. **Client Timestamp Forgery**: User A submits order with `createdAt: Timestamp.fromMillis(1000)` instead of `serverTimestamp()` -> DENIED.
8. **ID Poisoning**: User A writes to `/orders/` with a 200-char ID or invalid characters (`order$bad!`) -> DENIED.
9. **Value Poisoning on Update**: User A updates order `status` with a boolean or oversized string -> DENIED.
10. **Terminal State Bypass by Customer**: User A attempts to change a `'تم التسليم بنجاح ✅'` order back to `'قيد الانتظار ⏳'` -> DENIED.
11. **Unverified Admin Email Spoof**: User with `email: 'ahmed.adelgin@gmail.com'` and `email_verified: false` tries to list all orders or create a `/menuItems` doc -> DENIED.
12. **Self-Assigned Admin Escalation**: Non-admin user writes `{ role: 'admin' }` to `/admins/{theirUid}` -> DENIED.
