import { useSelector } from "react-redux";
import { api } from "../../services/api.js";
import useAction from "../../hooks/useAction.js";

function Row({ item, children }) {
  return (
    <div className="c">
      <b>{item.prop.title}</b> <span className="tag">{item.status}</span><br />
      {item.tenant.name} · {item.phone}<br />{item.msg}<br />
      {children}
    </div>
  );
}

export default function Requests() {
  const run = useAction();
  const { bookings, viewings } = useSelector((s) => s.market);
  const setBooking = (id, status) => run(() => api.patch(`/bookings/${id}`, { status }), `Booking ${status.toLowerCase()}`);
  const setViewing = (id, status) => run(() => api.patch(`/viewings/${id}`, { status }), `Viewing ${status.toLowerCase()}`);

  return (
    <>
      <h2>Booking requests</h2>
      {bookings.map((b) => (
        <Row key={b._id} item={b}>
          {b.status === "Pending" && <><button onClick={() => setBooking(b._id, "Accepted")}>Accept</button><button className="o" onClick={() => setBooking(b._id, "Rejected")}>Reject</button></>}
          {b.status === "Accepted" && <button onClick={() => setBooking(b._id, "Completed")}>Mark as completed</button>}
        </Row>
      ))}
      {!bookings.length && <p className="m">No booking requests yet.</p>}
      <h2>Viewing requests</h2>
      {viewings.map((v) => (
        <Row key={v._id} item={v}>
          {v.status === "Pending" && <><button onClick={() => setViewing(v._id, "Approved")}>Approve viewing</button><button className="o" onClick={() => setViewing(v._id, "Rejected")}>Reject</button></>}
        </Row>
      ))}
      {!viewings.length && <p className="m">No viewing requests.</p>}
    </>
  );
}
