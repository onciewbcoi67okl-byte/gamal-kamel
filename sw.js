self.addEventListener("push", (e) => {
  let data = { title: "منصة الأستاذ جمال كامل", body: "فيه جديد في المنصة", url: "/" };
  try { data = { ...data, ...e.data.json() }; } catch {}
  e.waitUntil(self.registration.showNotification(data.title, {
    body: data.body, dir: "rtl", lang: "ar",
    data: { url: data.url || "/" },
    vibrate: [120, 60, 120]
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(clients.openWindow(e.notification.data.url || "/"));
});
