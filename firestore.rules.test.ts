/**
 * Firestore Security Rules Verification Specification (Dirty Dozen Test Suite)
 */
export interface DirtyPayloadTestCase {
  id: number;
  name: string;
  collection: string;
  docId: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  auth: {
    uid: string;
    email?: string;
    email_verified?: boolean;
  } | null;
  payload?: Record<string, unknown>;
  expectedResult: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_TESTS: DirtyPayloadTestCase[] = [
  {
    id: 1,
    name: 'Shadow Field Injection on Course',
    collection: 'courses',
    docId: 'omics-101',
    operation: 'create',
    auth: { uid: 'admin-1', email: 'azizulsheikh2003@gmail.com', email_verified: true },
    payload: {
      id: 'omics-101',
      title: 'Valid Title',
      status: 'Upcoming',
      courseFee: 100,
      isSuperFeatured: true
    },
    expectedResult: 'PERMISSION_DENIED'
  },
  {
    id: 2,
    name: 'Admin Email Spoofing without Verification',
    collection: 'courses',
    docId: 'omics-101',
    operation: 'delete',
    auth: { uid: 'spoof-admin', email: 'azizulsheikh2003@gmail.com', email_verified: false },
    expectedResult: 'PERMISSION_DENIED'
  },
  {
    id: 3,
    name: 'PII Blanket Read on Students by Non-Owner',
    collection: 'students',
    docId: 'stu-2',
    operation: 'get',
    auth: { uid: 'user-A', email: 'a@example.com', email_verified: true },
    expectedResult: 'PERMISSION_DENIED'
  },
  {
    id: 4,
    name: 'Unconstrained List Query on Students by Non-Admin',
    collection: 'students',
    docId: '*',
    operation: 'list',
    auth: { uid: 'user-A', email: 'a@example.com', email_verified: true },
    expectedResult: 'PERMISSION_DENIED'
  },
  {
    id: 5,
    name: 'Privilege Escalation on Student Status during Creation',
    collection: 'students',
    docId: 'stu-new',
    operation: 'create',
    auth: { uid: 'user-A', email: 'a@example.com', email_verified: true },
    payload: {
      id: 'stu-new',
      userId: 'user-A',
      name: 'Student A',
      email: 'a@example.com',
      courseTitle: 'Bioinformatics 101',
      status: 'Current',
      joinedDate: '2026-11-08'
    },
    expectedResult: 'PERMISSION_DENIED'
  },
  {
    id: 6,
    name: 'Identity Spoofing on Student Creation',
    collection: 'students',
    docId: 'stu-new',
    operation: 'create',
    auth: { uid: 'user-A', email: 'a@example.com', email_verified: true },
    payload: {
      id: 'stu-new',
      userId: 'user-B',
      name: 'Student A',
      email: 'a@example.com',
      courseTitle: 'Bioinformatics 101',
      status: 'Enroll',
      joinedDate: '2026-11-08'
    },
    expectedResult: 'PERMISSION_DENIED'
  },
  {
    id: 7,
    name: 'Terminal State Mutation on Alumni Student Record',
    collection: 'students',
    docId: 'stu-alumni',
    operation: 'update',
    auth: { uid: 'user-A', email: 'a@example.com', email_verified: true },
    payload: {
      transactionId: 'NEW-TRX-999'
    },
    expectedResult: 'PERMISSION_DENIED'
  },
  {
    id: 8,
    name: 'ID Poisoning Attack with Invalid Characters',
    collection: 'students',
    docId: 'invalid$id!with*chars',
    operation: 'create',
    auth: { uid: 'user-A', email: 'a@example.com', email_verified: true },
    payload: {
      id: 'invalid$id!with*chars',
      userId: 'user-A',
      name: 'Student A',
      email: 'a@example.com',
      courseTitle: 'Bioinformatics 101',
      status: 'Enroll',
      joinedDate: '2026-11-08'
    },
    expectedResult: 'PERMISSION_DENIED'
  },
  {
    id: 9,
    name: 'Denial of Wallet String Overflow on Student Name',
    collection: 'students',
    docId: 'stu-overflow',
    operation: 'create',
    auth: { uid: 'user-A', email: 'a@example.com', email_verified: true },
    payload: {
      id: 'stu-overflow',
      userId: 'user-A',
      name: 'A'.repeat(500),
      email: 'a@example.com',
      courseTitle: 'Bioinformatics 101',
      status: 'Enroll',
      joinedDate: '2026-11-08'
    },
    expectedResult: 'PERMISSION_DENIED'
  },
  {
    id: 10,
    name: 'Unbounded Array Injection on Publication Keywords',
    collection: 'publications',
    docId: 'pub-overflow',
    operation: 'create',
    auth: { uid: 'admin-1', email: 'azizulsheikh2003@gmail.com', email_verified: true },
    payload: {
      id: 'pub-overflow',
      title: 'Valid Paper',
      authors: 'Author A',
      journal: 'Nature',
      year: 2026,
      status: 'Published',
      keywords: Array.from({ length: 30 }, (_, i) => `kw-${i}`)
    },
    expectedResult: 'PERMISSION_DENIED'
  },
  {
    id: 11,
    name: 'Self-Assigned Admin Role Escalation',
    collection: 'admins',
    docId: 'user-A',
    operation: 'create',
    auth: { uid: 'user-A', email: 'a@example.com', email_verified: true },
    payload: {
      uid: 'user-A',
      email: 'a@example.com',
      name: 'Fake Admin'
    },
    expectedResult: 'PERMISSION_DENIED'
  },
  {
    id: 12,
    name: 'Immutable Field Tampering on Student Update',
    collection: 'students',
    docId: 'stu-1',
    operation: 'update',
    auth: { uid: 'user-A', email: 'a@example.com', email_verified: true },
    payload: {
      courseTitle: 'Tampered Course Title'
    },
    expectedResult: 'PERMISSION_DENIED'
  }
];
