# OmicsLab-bd Firestore Security Specification

## 1. Data Invariants
1. **Global Default-Deny**: Any path not explicitly matched is unconditionally denied (`allow read, write: if false`).
2. **Path Variable Hardening**: Every document ID (`courseId`, `studentId`, `publicationId`, `researcherId`, `adminUid`) on single-document operations (`get`, `create`, `update`, `delete`) must satisfy `isValidId(id)` (`id is string && id.size() <= 128 && id.matches('^[a-zA-Z0-9_\\-]+$')`).
3. **Admin Verification**: Administrator privileges (`isAdmin()`) require an authenticated session where either a document exists in `/admins/$(request.auth.uid)` OR `request.auth.token.email_verified == true` and `request.auth.token.email` matches the bootstrapped administrator emails (`azizulsheikh2003@gmail.com`, `omicslabbd@gmail.com`, `admin@omicslab-bd.org`). Unverified email claims are strictly rejected.
4. **Public Catalog Integrity**: `/courses/{courseId}`, `/publications/{publicationId}`, and `/researchers/{researcherId}` are publicly readable (`get`, `list`), but writes (`create`, `update`, `delete`) are strictly restricted to `isAdmin()` and must pass `isValidCourse()`, `isValidPublication()`, and `isValidResearcher()` schema blueprints.
5. **PII Isolation & Student Ownership**: `/students/{studentId}` contains student PII (`email`, `phone`, `senderNumber`, `transactionId`).
   - `get` and `list` are strictly restricted to `isAdmin()` or the owning student (`isSignedIn() && resource.data.userId == request.auth.uid`). Blanket `isSignedIn()` reads or lists are forbidden.
   - Non-admin students creating an enrollment must have `request.auth.token.email_verified == true`, must set `incoming().userId == request.auth.uid`, and must initialize `incoming().status == 'Enroll'`.
   - Once a student enrollment reaches terminal status `'Alumni'`, non-admin updates are locked (`existing().status != 'Alumni'`).

## 2. The "Dirty Dozen" Payloads
1. **Payload 1 (Shadow Field Injection on Course)**: Adding `"isSuperFeatured": true` to `/courses/omics-101`. Rejected by `hasOnly()`.
2. **Payload 2 (Admin Email Spoofing without Verification)**: Request with `email: "azizulsheikh2003@gmail.com"` and `email_verified: false` attempting to create a course. Rejected by `email_verified == true` gate.
3. **Payload 3 (PII Blanket Read on Students)**: Authenticated user `uid: "user-A"` attempting `get` on `/students/stu-B` where `userId == "user-B"`. Rejected by owner/admin check.
4. **Payload 4 (Unconstrained List Query on Students)**: Authenticated non-admin user attempting `list` on `/students` without `where('userId', '==', request.auth.uid)`. Rejected by `resource.data.userId == request.auth.uid`.
5. **Payload 5 (Privilege Escalation on Student Status)**: Student `uid: "user-A"` creating `/students/stu-1` with `status: "Current"` or `"Alumni"`. Rejected because non-admin creation enforces `incoming().status == 'Enroll'`.
6. **Payload 6 (Identity Spoofing on Student Creation)**: Student `uid: "user-A"` creating `/students/stu-1` with `userId: "user-B"`. Rejected by `incoming().userId == request.auth.uid`.
7. **Payload 7 (Terminal State Mutation)**: Student `uid: "user-A"` attempting to update `/students/stu-1` when `existing().status == 'Alumni'`. Rejected by terminal state lock.
8. **Payload 8 (ID Poisoning Attack)**: Creating a document with a 200-character ID or special characters (`stu/../../hack`). Rejected by `isValidId()`.
9. **Payload 9 (Denial of Wallet String Overflow)**: Creating a student record with a 10,000-character `name`. Rejected by `data.name.size() <= 200`.
10. **Payload 10 (Unbounded Array Injection)**: Creating a publication with 50 keywords. Rejected by `data.keywords.size() <= 15`.
11. **Payload 11 (Self-Assigned Admin Role)**: Non-admin user attempting to write `/admins/user-A`. Rejected by `isAdmin()` gate.
12. **Payload 12 (Immutable Field Tampering)**: Student `uid: "user-A"` attempting to change `userId` or `courseTitle` during an update on `/students/stu-1`. Rejected by `affectedKeys().hasOnly(['phone', 'paymentMethod', 'senderNumber', 'transactionId'])` and `incoming().userId == existing().userId`.
