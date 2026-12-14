import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setCriteria } from "../../features/searchSlice.js";
import { CAT } from "../../constants.js";
import PropertyCard from "../../components/PropertyCard.jsx";
import { formData } from "../../components/Field.jsx";

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((s) => s.auth.user);
  const { properties, bookings } = useSelector((s) => s.market);
  const count = (status) => bookings.filter((b) => b.status === status).length;

  return (
    <>
      <h2>Find your next place, {user.name.split(" ")[0]}</h2>
      <form className="c" onSubmit={(e) => { dispatch(setCriteria({ area: formData(e).area })); navigate("/search"); }}>
        <input name="area" placeholder="Search area (DHA, Gulshan, Clifton)" />
        <button>Find</button>
      </form>
      <p>
        <span className="tag">Pending {count("Pending")}</span>
        <span className="tag">Confirmed {count("Accepted")}</span>
        <span className="tag">Completed {count("Completed")}</span>
      </p>
      <div className="g">
        {Object.entries(CAT).map(([key, label]) => (
          <Link key={key} className="c" to={`/requirements/${key}`}><b>{label}</b></Link>
        ))}
      </div>
      <h2>Available now</h2>
      <div className="g">{properties.filter((p) => p.active).map((p) => <PropertyCard key={p._id} property={p} />)}</div>
    </>
  );
}
