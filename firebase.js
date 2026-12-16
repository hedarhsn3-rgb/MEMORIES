import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBrynzNGHHHla1PJg_BMMcKHENp2_84nYo",
  authDomain: "memories-83d9b.firebaseapp.com",
  projectId: "memories-83d9b",
  storageBucket: "memories-83d9b.firebasestorage.app",
  messagingSenderId: "274887223821",
  appId: "1:274887223821:web:44b618f0c987afb03c4344",
  measurementId: "G-LVM0GYVYHD"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

await signInAnonymously(auth);

export async function saveChoice(answer) {
  if (!["yes", "no"].includes(answer)) return;

  await addDoc(collection(db, "choices"), {
    answer,
    uid: auth.currentUser.uid,
    createdAt: serverTimestamp()
  });
}