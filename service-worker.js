const CACHE_PREFIX = "weather-check-in-";
const CACHE_NAME = `${CACHE_PREFIX}v6`;
const LEGACY_CACHE_PREFIX = "lesson-calendar-";
const OFFLINE_URL = new URL("./index.html", self.registration.scope).href;

const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./script.js",
  "./service-worker.js",
  "./manifest.webmanifest",
  "./de/index.html",
  "./de/styles.css",
  "./de/script.js",
  "./assets/loft-background.png",
  "./assets/day-going/day-going-scenes.png",
  "./assets/moods/bored.png",
  "./assets/moods/excited.png",
  "./assets/moods/great.png",
  "./assets/moods/happy.png",
  "./assets/moods/okay.png",
  "./assets/moods/sad.png",
  "./assets/moods/sleepy.png",
  "./assets/moods/tired.png",
  "./assets/weather/cloudy.svg",
  "./assets/weather/foggy.svg",
  "./assets/weather/partly-cloudy.svg",
  "./assets/weather/rainy.svg",
  "./assets/weather/snowy.svg",
  "./assets/weather/stormy.svg",
  "./assets/weather/sunny.svg",
  "./assets/weather/windy.svg",
  "./assets/weather-scenes/cloudy.png",
  "./assets/weather-scenes/cold.png",
  "./assets/weather-scenes/foggy.png",
  "./assets/weather-scenes/hot.png",
  "./assets/weather-scenes/partly-cloudy.png",
  "./assets/weather-scenes/rainy.png",
  "./assets/weather-scenes/snowy.png",
  "./assets/weather-scenes/stormy.png",
  "./assets/weather-scenes/sunny.png",
  "./assets/weather-scenes/warm.png",
  "./assets/weather-scenes/windy.png",
  "./de/assets/loft-background.png",
  "./de/assets/day-going/day-going-scenes.png",
  "./de/assets/moods/bored.png",
  "./de/assets/moods/excited.png",
  "./de/assets/moods/great.png",
  "./de/assets/moods/happy.png",
  "./de/assets/moods/okay.png",
  "./de/assets/moods/sad.png",
  "./de/assets/moods/sleepy.png",
  "./de/assets/moods/tired.png",
  "./de/assets/weather/cloudy.svg",
  "./de/assets/weather/foggy.svg",
  "./de/assets/weather/partly-cloudy.svg",
  "./de/assets/weather/rainy.svg",
  "./de/assets/weather/snowy.svg",
  "./de/assets/weather/stormy.svg",
  "./de/assets/weather/sunny.svg",
  "./de/assets/weather/windy.svg",
  "./de/assets/weather-scenes/cloudy.png",
  "./de/assets/weather-scenes/cold.png",
  "./de/assets/weather-scenes/foggy.png",
  "./de/assets/weather-scenes/hot.png",
  "./de/assets/weather-scenes/partly-cloudy.png",
  "./de/assets/weather-scenes/rainy.png",
  "./de/assets/weather-scenes/snowy.png",
  "./de/assets/weather-scenes/stormy.png",
  "./de/assets/weather-scenes/sunny.png",
  "./de/assets/weather-scenes/warm.png",
  "./de/assets/weather-scenes/windy.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => key !== CACHE_NAME && (key.startsWith(CACHE_PREFIX) || key.startsWith(LEGACY_CACHE_PREFIX)))
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  if (event.request.mode === "navigate") {
    event.respondWith(
      caches.match(event.request)
        .then(cached => cached || fetch(event.request))
        .catch(() => caches.match(OFFLINE_URL))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      if (response.ok && new URL(event.request.url).origin === self.location.origin) {
        const copy = response.clone();
        event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy)));
      }
      return response;
    }))
  );
});