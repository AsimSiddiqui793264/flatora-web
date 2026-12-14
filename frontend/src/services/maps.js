let promise;

export const loadGoogleMaps = () =>
  (promise ??= new Promise((resolve, reject) => {
    const key = import.meta.env.VITE_GOOGLE_MAPS_KEY;
    if (!key) return reject(new Error("Add VITE_GOOGLE_MAPS_KEY to frontend/.env to show the map"));
    if (window.google?.maps) return resolve(window.google.maps);
    window.__initGoogleMaps = () => resolve(window.google.maps);
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${key}&callback=__initGoogleMaps`;
    script.onerror = () => reject(new Error("Google Maps failed to load"));
    document.head.appendChild(script);
  }));
