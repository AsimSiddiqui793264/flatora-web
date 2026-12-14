import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { api } from "../../services/api.js";
import useAction from "../../hooks/useAction.js";

export default function MyBookings() {
  const run = useAction();
  const bookings = useSelector((s) => s.market.bookings);

  return (
    <>
      <h2>My bookings</h2>
      {bookings.map((b) => (
        <div className="c" key={b._id}>
          {b.prop
            ? <Link to={`/property/${b.prop._id}`}>{b.prop.title}</Link>
            : <span className="m">This listing is no longer available</span>} <span className="tag">{b.status}</span>
          <br />
          {b.status === "Pending" && <button className="o" onClick={() => run(() => api.patch(`/bookings/${b._id}`, { status: "Cancelled" }), "Booking cancelled")}>Cancel</button>}
        </div>
      ))}
      {!bookings.length && <p className="m">No bookings yet.</p>}
    </>
  );
}
