import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { api } from "../../services/api.js";
import useAction from "../../hooks/useAction.js";
import { rs } from "../../constants.js";
import { Field, formData } from "../../components/Field.jsx";

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const run = useAction();
  const user = useSelector((s) => s.auth.user);
  const property = useSelector((s) => s.market.properties.find((p) => p._id === id));
  if (!property) return <p>Property unavailable.</p>;

  const submit = async (e) => {
    const data = formData(e);
    const { ok } = await run(() => api.post("/bookings", { ...data, prop: id }), "Booking request sent");
    if (ok) navigate("/bookings");
  };

  return (
    <form className="c" onSubmit={submit}>
      <h2>Book {property.title}</h2>
      <p>Rent {rs(property.rent)}, advance {rs(property.adv)}, broker fee {rs(property.fee)}</p>
      <Field name="phone" label="Contact phone number" value={user.phone} required />
      <Field name="msg" label="Short message (optional)" />
      <button>Submit booking request</button>
    </form>
  );
}
