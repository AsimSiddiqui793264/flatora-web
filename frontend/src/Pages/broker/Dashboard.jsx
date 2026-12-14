import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Dashboard() {
  const user = useSelector((s) => s.auth.user);
  const { properties, bookings, viewings } = useSelector((s) => s.market);
  const mine = properties.filter((p) => p.broker?._id === user._id);
  const stats = [
    ["Total properties", mine.length],
    ["Active listings", mine.filter((p) => p.active).length],
    ["Pending requests", [...bookings, ...viewings].filter((x) => x.status === "Pending").length],
    ["Accepted / completed", bookings.filter((b) => ["Accepted", "Completed"].includes(b.status)).length],
  ];

  return (
    <>
      <h2>Dashboard</h2>
      {user.ver !== "Verified" && <div className="c"><b>Verification: {user.ver}</b><p>You can list properties once an admin verifies your document. <Link to="/profile">Open profile</Link></p></div>}
      <div className="g">{stats.map(([label, value]) => <div className="c" key={label}>{label}<h2>{value}</h2></div>)}</div>
      <Link className="b" to="/broker/add-property">Add new property</Link>
    </>
  );
}
