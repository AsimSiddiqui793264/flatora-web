import { Link } from "react-router-dom";
import { CAT, rs } from "../constants.js";

export const Cover = ({ property }) =>
  property.imgs?.[0] ? <img className="ph" src={property.imgs[0]} alt="" /> : <div className="ph">{CAT[property.cat]}</div>;

export default function PropertyCard({ property: p, children }) {
  return (
    <div className="c">
      <Cover property={p} />
      <h3><Link to={`/property/${p._id}`}>{p.title}</Link></h3>
      <div className="m">{p.area}, {p.city}</div>
      <b>{rs(p.rent)}</b> / month {p.broker?.ver === "Verified" && <span className="tag">✓ Verified broker</span>}
      {children}
    </div>
  );
}
