import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where
} from "firebase/firestore";

import { db } from "./firebase";

function requireDb() {
  if (!db) throw new Error("Firebase config eksik.");
  return db;
}

function serializeDate(value) {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (typeof value.toDate === "function") return value.toDate().toISOString();
  return "";
}

function normalizeDoc(snapshot) {
  const data = snapshot.data();
  return {
    id: snapshot.id,
    ...data,
    createdAt: serializeDate(data.createdAt),
    updatedAt: serializeDate(data.updatedAt),
    lastReplyAt: serializeDate(data.lastReplyAt)
  };
}

export async function loadCloudProfile(uid) {
  const snapshot = await getDoc(doc(requireDb(), "users", uid));
  return snapshot.exists() ? snapshot.data() : null;
}

export async function saveCloudProfile(uid, profile) {
  const payload = {
    displayName: profile.displayName || "",
    homeCity: profile.homeCity || "",
    bio: profile.bio || "",
    photoURL: profile.photoURL || "",
    settings: profile.settings || {},
    updatedAt: serverTimestamp()
  };
  await setDoc(doc(requireDb(), "users", uid), payload, { merge: true });
  await setDoc(
    doc(requireDb(), "publicProfiles", uid),
    {
      name: payload.displayName,
      photoURL: payload.photoURL,
      updatedAt: serverTimestamp()
    },
    { merge: true }
  );
  return payload;
}

export async function loadCloudPlans(uid) {
  const snapshot = await getDocs(
    query(collection(requireDb(), "plans"), where("ownerUid", "==", uid), limit(40))
  );
  return snapshot.docs
    .map(normalizeDoc)
    .filter((review) => (review.status || "published") === "published")
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
}

export async function saveCloudPlan(uid, plan) {
  const payload = {
    ...plan,
    ownerUid: uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  };
  await setDoc(doc(requireDb(), "plans", plan.id), payload, { merge: true });
}

export async function deleteCloudPlan(uid, planId) {
  const planRef = doc(requireDb(), "plans", planId);
  const snapshot = await getDoc(planRef);
  if (snapshot.exists() && snapshot.data().ownerUid === uid) {
    await deleteDoc(planRef);
  }
}

export async function loadCloudFavorites(uid) {
  const snapshot = await getDoc(doc(requireDb(), "favorites", uid));
  const ids = snapshot.exists() ? snapshot.data().destinationIds : [];
  return Array.isArray(ids) ? ids.filter(Boolean) : [];
}

export async function saveCloudFavorites(uid, destinationIds) {
  await setDoc(
    doc(requireDb(), "favorites", uid),
    {
      destinationIds: Array.isArray(destinationIds) ? destinationIds.filter(Boolean) : [],
      updatedAt: serverTimestamp()
    },
    { merge: true }
  );
}

export async function loadCommunityTopics(category = "all") {
  const snapshot = await getDocs(query(collection(requireDb(), "topics"), orderBy("lastReplyAt", "desc"), limit(50)));
  return snapshot.docs
    .map(normalizeDoc)
    .filter((topic) => category === "all" || topic.category === category)
    .slice(0, 30);
}

export async function createCommunityTopic({ body, category, title, user }) {
  const payload = {
    title: title.trim(),
    body: body.trim(),
    category,
    photoURL: "",
    userId: user.uid,
    userName: user.displayName || user.email?.split("@")[0] || "Gezgin",
    createdAt: serverTimestamp(),
    lastReplyAt: serverTimestamp(),
    replyCount: 0,
    status: "published"
  };
  await addDoc(collection(requireDb(), "topics"), payload);
}

export async function loadCommunityReplies(topicId) {
  const snapshot = await getDocs(
    query(collection(requireDb(), "topics", topicId, "replies"), orderBy("createdAt", "asc"), limit(60))
  );
  return snapshot.docs.map(normalizeDoc);
}

export async function createCommunityReply({ body, topicId, user }) {
  const database = requireDb();
  await addDoc(collection(database, "topics", topicId, "replies"), {
    body: body.trim(),
    userId: user.uid,
    userName: user.displayName || user.email?.split("@")[0] || "Gezgin",
    photoURL: "",
    createdAt: serverTimestamp(),
    status: "published"
  });
  await updateDoc(doc(database, "topics", topicId), {
    replyCount: increment(1),
    lastReplyAt: serverTimestamp()
  });
}

export async function loadDestinationReviews(destinationId) {
  const snapshot = await getDocs(
    query(collection(requireDb(), "reviews"), where("destinationId", "==", destinationId), limit(40))
  );
  return snapshot.docs
    .map(normalizeDoc)
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
}

export async function loadDestinationReviewSummaries() {
  const snapshot = await getDocs(query(collection(requireDb(), "reviews"), limit(300)));
  return snapshot.docs.reduce((summaries, item) => {
    const review = item.data();
    if ((review.status || "published") !== "published") return summaries;
    const destinationId = review.destinationId;
    const rating = Number(review.rating);
    if (!destinationId || !Number.isFinite(rating)) return summaries;
    const current = summaries[destinationId] || { count: 0, total: 0, average: 0 };
    const count = current.count + 1;
    const total = current.total + rating;
    summaries[destinationId] = {
      count,
      total,
      average: total / count
    };
    return summaries;
  }, {});
}

export async function loadAdminReviews() {
  const snapshot = await getDocs(query(collection(requireDb(), "reviews"), limit(120)));
  return snapshot.docs
    .map(normalizeDoc)
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
}

export async function updateDestinationReviewStatus(reviewId, status) {
  await updateDoc(doc(requireDb(), "reviews", reviewId), {
    status,
    updatedAt: serverTimestamp()
  });
}

export async function deleteDestinationReview(reviewId) {
  await deleteDoc(doc(requireDb(), "reviews", reviewId));
}

export async function createDestinationReview({ destinationId, rating, text, user, userProfile }) {
  await addDoc(collection(requireDb(), "reviews"), {
    destinationId,
    userId: user.uid,
    userName: userProfile?.displayName || user.displayName || user.email?.split("@")[0] || "Gezgin",
    userPhotoURL: userProfile?.photoURL || user.photoURL || "",
    photoURL: "",
    rating: Number(rating),
    text: text.trim(),
    createdAt: serverTimestamp(),
    status: "published"
  });
}
