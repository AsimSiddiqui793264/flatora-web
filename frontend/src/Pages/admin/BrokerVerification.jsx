import { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { api } from "../../services/api.js";
import { showToast } from "../../features/uiSlice.js";
import useAction from "../../hooks/useAction.js";

export default function BrokerVerification() {
  const dispatch = useDispatch();
  const run = useAction();
  const brokers = useSelector((s) => s.market.brokers);
  const notes = useRef({});

  const review = (b, status) => {
    const successMessage = status === "Rejected"
      ? "Broker rejected. Account and listings deleted; booking history kept."
      : "Broker approved.";
    return run(() => api.patch(`/admin/brokers/${b._id}`, { status, note: notes.current[b._id]?.value || "" }), successMessage);
  };
  const viewDocument = async (b) => {
    try { window.open((await api.get(`/admin/brokers/${b._id}/document`)).url, "_blank", "noopener"); }
    catch (err) { dispatch(showToast(err.message)); }
  };

  return (
    <>
      <h2>Broker verification</h2>
      {brokers.map((b) => (
        <div className="c" key={b._id}>
          <b>{b.name}</b> <span className="tag">{b.ver}</span><br />
          {b.agency} · {b.phone} · {b.email}<br />{b.addr} · {b.years} years<br />
          Document type: {b.docKind || "none submitted"}<br />
          {b.hasDoc && <button className="o" onClick={() => viewDocument(b)}>View document</button>}
          {b.ver === "Verified" ? (
            <p className="tag approval-status">Approved</p>
          ) : (
            <>
              <input ref={(el) => (notes.current[b._id] = el)} placeholder="Note for the broker (optional)" defaultValue={b.verNote} style={{ marginTop: 8 }} />
              <button onClick={() => review(b, "Verified")}>Approve</button>
              <button className="danger-button" onClick={() => review(b, "Rejected")}>Reject &amp; delete</button>
            </>
          )}
        </div>
      ))}
      {!brokers.length && <p className="m">No brokers yet.</p>}
    </>
  );
}
