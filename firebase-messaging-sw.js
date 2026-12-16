importScripts('https://www.gstatic.com/firebasejs/13.5.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/13.5.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBrynzNGHHHla1PJg_BMMcKHENp2_84nYo",
  authDomain: "memories-83d9b.firebaseapp.com",
  projectId: "memories-83d9b",
  storageBucket: "memories-83d9b.firebasestorage.app",
  messagingSenderId: "274887223821",
  appId: "1:274887223821:web:44b618f0c987afb03c4344"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  self.registration.showNotification(
    payload.notification?.title || "MEMORIES",
    {
      body: payload.notification?.body || "وصل اختيار جديد",
      icon: "/icon.png"
    }
  );
});