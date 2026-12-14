import { useEffect, useRef, useState } from "react";
import { loadGoogleMaps } from "../services/maps.js";

// pts: [{ lat, lng, title }]. onMark(point) runs when a marker is clicked; pick(lat, lng) makes the map pickable.
export default function GoogleMap({ pts = [], onMark, pick, height = 360 }) {
  const el = useRef();
  const [error, setError] = useState("");

  useEffect(() => {
    loadGoogleMaps()
      .then((g) => {
        const map = new g.Map(el.current, { center: pts[0] ? { lat: pts[0].lat, lng: pts[0].lng } : { lat: 24.8607, lng: 67.0011 }, zoom: pts.length > 1 ? 11 : 15, mapTypeControl: false });
        const bounds = new g.LatLngBounds();
        pts.forEach((p) => {
          const marker = new g.Marker({ map, position: { lat: p.lat, lng: p.lng }, title: p.title, draggable: Boolean(pick) });
          bounds.extend(marker.getPosition());
          if (onMark) marker.addListener("click", () => onMark(p));
          if (pick) marker.addListener("dragend", (e) => pick(e.latLng.lat(), e.latLng.lng()));
        });
        if (pts.length > 1) map.fitBounds(bounds);
        if (pick) map.addListener("click", (e) => pick(e.latLng.lat(), e.latLng.lng()));
      })
      .catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(pts)]);

  return error ? <p className="m">{error}</p> : <div ref={el} style={{ height, borderRadius: 12, marginBottom: 12 }} />;
}
