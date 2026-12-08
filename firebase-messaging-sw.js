importScripts("https://www.gstatic.com/firebasejs/9.22.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.22.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyBPrK9ZZrKHWIKAQoZoLu2lnl6OWHRLxs",
  authDomain: "my---chat-77f28.firebaseapp.com",
  databaseURL: "https://my---chat-77f28-default-rtdb.firebaseio.com",
  projectId: "my---chat-77f28",
  storageBucket: "my---chat-77f28.firebasestorage.app",
  messagingSenderId: "540200491970",
  appId: "1:540200491970:web:8b1e8f4464fc44da97945b",
  measurementId: "G-QXS1M0J3G0"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = (payload.notification && payload.notification.title) || "رسالة جديدة";
  const body = (payload.notification && payload.notification.body) || "وصلك محتوى جديد في المفكرة السريعة";

  self.registration.showNotification(title, {
    body: body,
    dir: "rtl",
    lang: "ar",
    vibrate: [150, 70, 150],
    data: { url: self.location.origin + "/Afo-chat/" }
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || "/Afo-chat/";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
