import { readFileSync } from 'node:fs';
import {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} from '@firebase/rules-unit-testing';
import { doc, setDoc, getDoc, updateDoc, collection, getDocs, serverTimestamp } from 'firebase/firestore';

const PROJECT_ID = 'gen-lang-client-0843144820';

export async function runSecurityTests() {
  const testEnv = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: {
      rules: readFileSync('firestore.rules', 'utf8'),
    },
  });

  const userA = testEnv.authenticatedContext('userA', {
    email: 'usera@example.com',
    email_verified: true,
  });
  const unverifiedAdminSpoof = testEnv.authenticatedContext('spoofUid', {
    email: 'auracommunityact@gmail.com',
    email_verified: false,
  });
  const adminCtx = testEnv.authenticatedContext('adminUid', {
    email: 'auracommunityact@gmail.com',
    email_verified: true,
  });

  const dbA = userA.firestore();
  const dbSpoof = unverifiedAdminSpoof.firestore();
  const dbAdmin = adminCtx.firestore();

  // 1. Self-Admin Profile Creation -> FAIL
  await assertFails(
    setDoc(doc(dbA, 'profiles', 'userA'), {
      id: 'userA',
      full_name: 'Attacker',
      username: 'attacker',
      email: 'usera@example.com',
      country: 'IN',
      age_group: '18+',
      role: 'Developer',
      skills_interests: '',
      about: '',
      status: 'member',
      avatar_url: '',
      banner_url: '',
      is_admin: true,
      created_at: serverTimestamp(),
      updated_at: serverTimestamp(),
    })
  );

  // Valid baseline profile
  await assertSucceeds(
    setDoc(doc(dbA, 'profiles', 'userA'), {
      id: 'userA',
      full_name: 'User A',
      username: 'usera',
      email: 'usera@example.com',
      country: 'IN',
      age_group: '18+',
      role: 'Developer',
      skills_interests: '',
      about: '',
      status: 'not_applied',
      avatar_url: '',
      banner_url: '',
      is_admin: false,
      created_at: serverTimestamp(),
      updated_at: serverTimestamp(),
    })
  );

  // 2. Shadow Field Injection on Profile -> FAIL
  await assertFails(
    updateDoc(doc(dbA, 'profiles', 'userA'), {
      full_name: 'Hacker',
      shadowFlag: true,
      updated_at: serverTimestamp(),
    })
  );

  // 3. Unverified Admin Email Spoof -> FAIL
  await assertFails(getDocs(collection(dbSpoof, 'community_applications')));

  // 4. Cross-User PII Read -> FAIL
  const userB = testEnv.authenticatedContext('userB', {
    email: 'userb@example.com',
    email_verified: true,
  });
  await assertFails(getDoc(doc(userB.firestore(), 'profiles', 'userA')));

  // 5. Blanket Profile Listing -> FAIL
  await assertFails(getDocs(collection(dbA, 'profiles')));

  // 6. Self-Approval Application -> FAIL
  await assertFails(
    setDoc(doc(dbA, 'community_applications', 'app1'), {
      id: 'app1',
      user_id: 'userA',
      full_name: 'User A',
      username: 'usera',
      email: 'usera@example.com',
      country: 'IN',
      city_state: '',
      age_group: '18+',
      role: 'Developer',
      skills_interests: 'TS',
      introduction: 'Hi',
      reason_to_join: 'Build',
      contribution: 'Code',
      community_interests: 'Technology',
      discord: '',
      youtube: '',
      instagram: '',
      github: '',
      website: '',
      status: 'accepted',
      rejection_reason: null,
      admin_notes: null,
      submitted_at: serverTimestamp(),
      updated_at: serverTimestamp(),
      reviewed_at: null,
      reviewed_by: null,
    })
  );

  // 7. Application Impersonation -> FAIL
  await assertFails(
    setDoc(doc(dbA, 'community_applications', 'app2'), {
      id: 'app2',
      user_id: 'userB',
      full_name: 'User B',
      username: 'userb',
      email: 'userb@example.com',
      country: 'IN',
      city_state: '',
      age_group: '18+',
      role: 'Developer',
      skills_interests: 'TS',
      introduction: 'Hi',
      reason_to_join: 'Build',
      contribution: 'Code',
      community_interests: 'Technology',
      discord: '',
      youtube: '',
      instagram: '',
      github: '',
      website: '',
      status: 'under_review',
      rejection_reason: null,
      admin_notes: null,
      submitted_at: serverTimestamp(),
      updated_at: serverTimestamp(),
      reviewed_at: null,
      reviewed_by: null,
    })
  );

  // Valid application create -> PASS
  await assertSucceeds(
    setDoc(doc(dbA, 'community_applications', 'appValid'), {
      id: 'appValid',
      user_id: 'userA',
      full_name: 'User A',
      username: 'usera',
      email: 'usera@example.com',
      country: 'IN',
      city_state: '',
      age_group: '18+',
      role: 'Developer',
      skills_interests: 'TS',
      introduction: 'Hi',
      reason_to_join: 'Build',
      contribution: 'Code',
      community_interests: 'Technology',
      discord: '',
      youtube: '',
      instagram: '',
      github: '',
      website: '',
      status: 'under_review',
      rejection_reason: null,
      admin_notes: null,
      submitted_at: serverTimestamp(),
      updated_at: serverTimestamp(),
      reviewed_at: null,
      reviewed_by: null,
    })
  );

  // 8. Applicant Modifying Review Status -> FAIL
  await assertFails(
    updateDoc(doc(dbA, 'community_applications', 'appValid'), {
      status: 'accepted',
      updated_at: serverTimestamp(),
    })
  );

  // 9. Resource Poisoning via Oversized ID -> FAIL
  await assertFails(
    setDoc(doc(dbA, 'contact_messages', 'a'.repeat(200)), {
      id: 'a'.repeat(200),
      name: 'Spam',
      email: 'a@b.com',
      subject: 'Hello',
      message: 'Valid length message body',
      status: 'unread',
      created_at: serverTimestamp(),
      updated_at: serverTimestamp(),
    })
  );

  // 10. Value Poisoning Oversized String -> FAIL
  await assertFails(
    setDoc(doc(dbA, 'contact_messages', 'msgBig'), {
      id: 'msgBig',
      name: 'Spam',
      email: 'a@b.com',
      subject: 'Hello',
      message: 'x'.repeat(20000),
      status: 'unread',
      created_at: serverTimestamp(),
      updated_at: serverTimestamp(),
    })
  );

  // 11. Backdated Timestamp Spoofing -> FAIL
  await assertFails(
    setDoc(doc(dbA, 'contact_messages', 'msgBackdate'), {
      id: 'msgBackdate',
      name: 'User',
      email: 'a@b.com',
      subject: 'Hello',
      message: 'Valid length message body',
      status: 'unread',
      created_at: new Date('2020-01-01T00:00:00Z'),
      updated_at: serverTimestamp(),
    })
  );

  // 12. Orphan Event RSVP -> FAIL
  await assertFails(
    setDoc(doc(dbA, 'event_rsvps', 'fakeEvent_userA'), {
      id: 'fakeEvent_userA',
      event_id: 'fakeEvent',
      user_id: 'userA',
      created_at: serverTimestamp(),
    })
  );

  // Admin can update application
  await assertSucceeds(
    updateDoc(doc(dbAdmin, 'community_applications', 'appValid'), {
      status: 'accepted',
      reviewed_at: serverTimestamp(),
      reviewed_by: 'adminUid',
      updated_at: serverTimestamp(),
    })
  );

  await testEnv.cleanup();
}
