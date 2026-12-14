import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { api } from "../../services/api.js";
import useAction from "../../hooks/useAction.js";
import PropertyCard from "../../components/PropertyCard.jsx";

export default function MyProperties() {
  const run = useAction();
  const user = useSelector((s) => s.auth.user);
  const properties = useSelector((s) => s.market.properties).filter((p) => p.broker?._id === user._id);
  const [armed, setArmed] = useState("");

  const remove = (p) => (armed === p._id ? run(() => api.delete(`/properties/${p._id}`), "Property deleted") : setArmed(p._id));

  return (
    <>
      <h2>My properties</h2>
      <Link className="b" to="/broker/add-property">Add property</Link>
      <div className="g">
        {properties.map((p) => (
          <PropertyCard key={p._id} property={p}>
            <br /><span className="tag">{p.active ? "Active" : "Hidden"}</span><br />
            <Link className="b" to={`/broker/edit-property/${p._id}`}>Edit</Link>
            <button className="o" onClick={() => run(() => api.put(`/properties/${p._id}`, { active: !p.active }))}>{p.active ? "Hide" : "Activate"}</button>
            <button className="o" onClick={() => remove(p)}>{armed === p._id ? "Tap again to delete" : "Delete"}</button>
          </PropertyCard>
        ))}
      </div>
      {!properties.length && <p className="m">Add your first property.</p>}
    </>
  );
}
