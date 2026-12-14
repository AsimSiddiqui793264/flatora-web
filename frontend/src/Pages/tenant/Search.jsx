import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearSearch, setHere } from "../../features/searchSlice.js";
import { showToast } from "../../features/uiSlice.js";
import { matchProperties } from "../../services/matching.js";
import GoogleMap from "../../components/GoogleMap.jsx";
import PropertyCard from "../../components/PropertyCard.jsx";

const TIERS = ["Exact match", "Good match", "Nearby alternative"];

export default function Search() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { properties } = useSelector((s) => s.market);
  const { criteria, here } = useSelector((s) => s.search);
  const matches = useMemo(() => matchProperties(properties, criteria, here), [properties, criteria, here]);
  const points = matches.map((m) => m.p).filter((p) => p.lat != null).map((p) => ({ lat: p.lat, lng: p.lng, title: p.title, id: p._id }));

  const locate = () =>
    navigator.geolocation?.getCurrentPosition(
      (pos) => dispatch(setHere([pos.coords.latitude, pos.coords.longitude])),
      () => dispatch(showToast("Location not available"))
    );

  return (
    <>
      <h2>Map search</h2>
      <button onClick={locate}>Use my location</button>
      <button className="o" onClick={() => dispatch(clearSearch())}>Clear filters</button>
      {points.length > 0 && <GoogleMap pts={points} onMark={(p) => navigate(`/property/${p.id}`)} />}
      {TIERS.map((label, tier) => {
        const group = matches.filter((m) => m.tier === tier);
        return (
          group.length > 0 && (
            <div key={label}>
              <h2>{label}</h2>
              <div className="g">
                {group.map((m) => (
                  <PropertyCard key={m.p._id} property={m.p}>
                    <br />
                    <span className="tag">{m.score}% match</span>
                    {m.d != null && <span className="tag">{m.d.toFixed(1)} km</span>}
                  </PropertyCard>
                ))}
              </div>
            </div>
          )
        );
      })}
      {!matches.length && <p className="m">No matches. Raise the budget or clear filters.</p>}
    </>
  );
}
