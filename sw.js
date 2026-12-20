self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener("push", (e) => {
  let data = {
    title: "منصة الأستاذ جمال كامل",
    body: "فيه جديد في المنصة",
    url: "/",
    tag: "gamal-kamel"
  };
  try {
    const parsed = e.data ? e.data.json() : {};
    data = { ...data, ...parsed };
  } catch {}
  e.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      dir: "rtl",
      lang: "ar",
      icon: "/gamal6.png",
      badge: "/gamal6.png",
      tag: data.tag || "gamal-kamel",
      renotify: true,
      data: { url: data.url || "/" },
      vibrate: [120, 60, 120]
    })
  );
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const targetUrl = (e.notification.data && e.notification.data.url) || "/";
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((windowClients) => {
      const target = new URL(targetUrl, self.location.origin);
      for (const client of windowClients) {
        try {
          const clientUrl = new URL(client.url);
          if (clientUrl.origin === target.origin) {
            if (clientUrl.pathname !== target.pathname && "navigate" in client) {
              return client.navigate(target.href).then(() => client.focus());
            }
            return client.focus();
          }
        } catch {}
      }
      return self.clients.openWindow(target.href);
    })
  );
});
