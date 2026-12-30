# Security Specification & Payload-First TDD (`firestore.rules`)

## 1. Data Invariants
1. **Master Property Catalog (`/properties/{propertyId}`)**:
   - Publicly readable (`get`, `list`) because luxury listings contain no PII.
   - Only verified admins (`isAdmin()`) may create, update, or delete properties.
   - Document `id` must match path `{propertyId}` and match `^[a-zA-Z0-9_\-]+$` (max 64 chars).
   - `images` list bounded to 1–12 strings; `features` list bounded to 0–20 strings.
   - `beds`, `baths`, `garage`, `sqft`, `yearBuilt`, `price` bounded to realistic numeric ranges.
   - `createdAt` immutable and equals `request.time` on create; `updatedAt` equals `request.time` on create/update.
2. **Private Client Inquiries (`/inquiries/{inquiryId}`)**:
   - Contains PII (`name`, `userEmail`, `phone`, `message`). Blanket reads/lists are **strictly forbidden**.
   - Only verified signed-in users (`isVerifiedUser()`) can submit an inquiry (`create`).
   - On `create`: `userId == request.auth.uid`, `userEmail == request.auth.token.email`, `status == 'Pending'`, `adminNote == ''`, and if `propertyId != ''` the referenced property MUST exist in `/properties/{propertyId}`.
   - On `read`/`list`: strictly limited to `resource.data.userId == request.auth.uid || isAdmin()`.
   - On `update`: strictly limited to **admins** (`isAdmin()`). Admins can transition `status` between `'Pending'` and `'Confirmed'` and update `adminNote` and `updatedAt` (with `affectedKeys().hasOnly(['status', 'adminNote', 'updatedAt'])`).
   - On `delete`: allowed for `isAdmin()` or the owning user (`resource.data.userId == request.auth.uid`).
3. **Admin Allowlist (`/admins/{adminId}`)**:
   - Bootstrapped owner email (`ramnarayanyadav969161@gmail.com`) is trusted **only** when `request.auth.token.email_verified == true`.
   - Client SDK writes (`create`, `update`, `delete`) to `/admins/{adminId}` are unconditionally denied (`if false`).
   - Reads are restricted to `request.auth.uid == adminId || isAdmin()`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return `PERMISSION_DENIED`)
1. **Unauthenticated property write**: `POST /properties/evil-1` with no auth.
2. **Non-admin property edit**: Verified user (not admin) updates `price: 1` on `/properties/sm-01`.
3. **Spoofed admin email**: User with `email: 'ramnarayanyadav969161@gmail.com'` and `email_verified: false` deletes `/properties/sm-01`.
4. **Shadow field injection on property create**: Admin creates `/properties/sm-99` with extra field `isVerified: true`.
5. **Oversized image array poisoning**: Admin creates `/properties/sm-98` with 50 image URLs.
6. **ID poisoning attack**: Admin creates `/properties/` + 200-char ID containing spaces/slashes.
7. **Self-confirmed inquiry on create**: Signed-in user submits `/inquiries/inq-1` with `status: 'Confirmed'`.
8. **Impersonated inquiry owner**: User A submits `/inquiries/inq-2` with `userId: 'USER_B_UID'`.
9. **Client tampering with inquiry status**: User A updates their own inquiry `/inquiries/inq-3` setting `status: 'Confirmed'` or `adminNote: 'Approved'`.
10. **PII scrape via list query**: User B runs `list /inquiries` without `where('userId', '==', UserB.uid)`.
11. **Orphaned property reference**: User A creates `/inquiries/inq-4` with `propertyId: 'non-existent-id'`.
12. **Self-assigned admin privilege escalation**: User A creates `/admins/USER_A_UID` with `{ uid: USER_A_UID, email: UserA.email }`.
