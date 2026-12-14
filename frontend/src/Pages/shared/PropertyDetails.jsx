import { Link, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { api } from "../../services/api.js";
import useAction from "../../hooks/useAction.js";
import { AM, CAT, EL, FUR, GAS, TT, WA, rs } from "../../constants.js";
import GoogleMap from "../../components/GoogleMap.jsx";
import { Cover } from "../../components/PropertyCard.jsx";

export default function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const run = useAction();
  const user = useSelector((s) => s.auth.user);
  const { properties, viewings } = useSelector((s) => s.market);
  const p = properties.find((x) => x._id === id);
  if (!p) return <p>Property unavailable.</p>;
  const viewing = [...viewings].reverse().find((v) => v.prop?._id === id);
  const tenant = user.role === "tenant";

  return (
    <div className="c">
      <Cover property={p} />
      {p.imgs.slice(1).map((src) => <img key={src} src={src} alt="" style={{ width: 110, margin: 4 }} />)}
      <h2>{p.title}</h2>
      <p><b>{rs(p.rent)}</b> / month<br />Advance {rs(p.adv)} · Broker fee {rs(p.fee)}</p>
      <span className="tag">{CAT[p.cat]}</span><span className="tag">For {TT[p.tt]}</span>
      {!p.hidden ? (
        <>
          <p>{p.desc}</p>
          {p.video && <video controls src={p.video} style={{ width: "100%", borderRadius: 8 }} />}
          <p>{p.rooms} rooms, {p.bed} bedrooms, {p.bath} bathrooms, {FUR[p.fur]}</p>
          <p>Electricity: {EL[p.el]}<br />Water: {WA[p.water]}<br />Gas: {GAS[p.gas]}</p>
          {[...p.am.map((a) => AM[a]), ...(p.extra || "").split(",")].filter(Boolean).map((a) => <span className="tag" key={a}>{a}</span>)}
          {p.lat != null && <GoogleMap pts={[{ lat: p.lat, lng: p.lng, title: p.title }]} height={240} />}
          <p>{p.address}, {p.city}<br /><a target="_blank" rel="noopener" href={`https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`}>Get directions in Google Maps</a></p>
        </>
      ) : (
        <>
          <p className="m">Full details need the broker’s approval.</p>
          {viewing ? <span className="tag">Viewing request: {viewing.status}</span> : <button onClick={() => run(() => api.post("/viewings", { prop: id }), "Viewing request sent")}>Request viewing permission</button>}
        </>
      )}
      <p>Broker: {tenant ? <Link to={`/brokers/${p.broker._id}`}>{p.broker.name}</Link> : p.broker.name}</p>
      {tenant && (
        <>
          <a className="b" href={`tel:${p.broker.phone}`}>Call {p.broker.phone}</a>
          {!p.hidden && <button onClick={() => navigate(`/book/${id}`)}>Book this property</button>}
        </>
      )}
    </div>
  );
}
